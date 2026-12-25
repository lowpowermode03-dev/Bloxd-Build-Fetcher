export const id = 66;
export const ids = [66];
export const modules = {
  7788: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt
    });
    var kt = Bt(13),
      St = Bt(19),
      Nt = Bt(1582),
      gt = Bt(1652);
    const Lt = 3e4,
      Yt = 1e3;

    function Dt() {
      return "visible" === document.visibilityState && "inGame" === kt.e.get("gameState") && (0, Nt.D)()
    }

    function dt(tt, rt) {
      (0, gt.q)() || function(tt, rt, Bt) {
        let kt = 0;
        const St = setInterval((() => {
          rt() && (kt += Yt, kt >= tt && (clearInterval(St), Bt()))
        }), Yt)
      }(Lt, Dt, (() => {
        rt().then((() => {
          tt(`saved for the player after ${Lt/1e3} s of play`), (0, gt.F)(), St.g.Fx("chat", {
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
  7786: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      installRenderDebug: () => lr,
      renderDebugPlayable: () => er,
      startRenderDebug: () => or,
      waitForDraw: () => Hr
    });
    var kt = Bt(2447),
      St = Bt(7788),
      Nt = Bt(1652);
    const gt = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Lt(tt) {
      return 7 & tt
    }

    function Yt(tt) {
      return tt >>> 11 & 1
    }

    function Dt(tt) {
      return [1 + (tt >>> 18 & 63), 1 + (tt >>> 24 & 63)]
    }
    const dt = 9 / 16,
      xt = 7 / 16,
      nt = 9 / 16;

    function Ut(tt, rt) {
      const [Bt, , kt] = tt, St = Lt(kt), Nt = function(tt, rt, Bt) {
        return rt + (1 === (22 >>> tt & 1) ? 4 - Bt : Bt) & 3
      }(St, Yt(kt), rt), gt = St >>> 1, [Ut, Mt] = Dt(Bt), it = 1 === Nt || 2 === Nt ? Ut : 0, Wt = Nt >= 2 ? Mt : 0, ft = [63 & Bt, Bt >>> 6 & 63, Bt >>> 12 & 63], Kt = [...ft];
      return Kt[2 === gt ? 0 : 2] += it, Kt[1 === gt ? 0 : 1] += Wt, Kt[1] += function(tt, rt, Bt) {
          if (tt >>> 21 & 1) return 0;
          const kt = rt >>> 1 !== 1;
          return (kt ? Bt >= 2 : 2 === rt) ? -(tt >>> 12 & 15) / 16 : kt ? (tt >>> 24 & 15) / 16 : 0
        }(kt, St, Nt),
        function(tt, rt, Bt, kt) {
          if (0 === (tt >>> 21 & 1)) return;
          const St = tt >>> 25 & 15;
          if (0 !== St) {
            const Nt = 3 === (tt >>> 22 & 3),
              gt = Nt ? (3 + 2 * (3 & St)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & St],
              Lt = Nt ? (5 + 2 * (St >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][St >>> 2],
              Yt = (tt >>> 22 & 1 ? rt >>> 1 === 2 : 1 === (tt >>> 24 & 1)) ? 0 : 2;
            kt[Yt] = Bt[Yt] + (kt[Yt] > Bt[Yt] ? Lt : gt)
          }
          if (tt >>> 22 & 1) kt[rt >>> 1] += 0 === (1 & rt) ? dt : -dt;
          else if (tt >>> 23 & 1) {
            const rt = tt >>> 24 & 1 ? 2 : 0;
            kt[rt] = Bt[rt] + (kt[rt] > Bt[rt] ? nt : xt)
          }
        }(kt, St, ft, Kt), Kt
    }

    function Mt(tt) {
      const rt = Math.max(...Dt(tt[0]));
      return 1 === rt ? "1" : rt <= 4 ? "2-4" : rt <= 16 ? "5-16" : "17-64"
    }
    const it = 16;

    function Wt(tt) {
      let rt = 2166136261;
      for (let Bt = 0; Bt < tt.length; Bt++) rt = Math.imul(rt ^ tt[Bt], 16777619);
      return rt >>> 0
    }

    function ft(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const kt = Math.max(0, rt - Bt),
        St = Math.min(tt.length, rt + Bt),
        Nt = [];
      for (let gt = kt; gt < St; gt++) {
        const Bt = tt[gt].toString(16).padStart(2, "0");
        Nt.push(gt === rt ? `[${Bt}]` : Bt)
      }
      return Nt.join(" ")
    }
    var Kt = Bt(7794);
    class Zt {
      constructor(tt, rt) {
        this.print = tt, this.now = rt, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Vx = [], this.dropped = 0
      }
      line(tt) {
        const rt = this.now();
        if (rt - this.second >= 1e3 && (this.second = rt, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(tt);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${tt} (the last line here: the rest go to bloxdDebug.save())` : tt)
      }
      keep(tt) {
        this.sections++, this.store(tt)
      }
      store(tt) {
        this.Vx.push(`${new Date(Date.now()).toISOString()} ${tt}`), this.Vx.length > 2e4 && (this.Vx.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Vx].join("\n")
      }
    }
    let Xt = null;

    function Qt() {
      if (null === Xt) {
        const tt = new Zt((tt => {
          (0, Nt.l)("render", tt)
        }), (() => performance.now()));
        (0, Nt.i)("render", (() => tt.dump())), Xt = tt
      }
      return Xt
    }

    function wt(tt) {
      Qt().line(tt)
    }

    function ht(tt) {
      Qt().keep(tt)
    }

    function Ot(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return tt.length <= rt ? tt : `${tt.slice(0,rt)}... (${tt.length-rt} more characters)`
    }

    function jt(tt, rt, Bt, kt, St, Nt) {
      const gt = Kt.K.pendingCheck;
      if (null === gt) return;
      const Lt = "undefined" !== typeof WebGL2RenderingContext && tt instanceof WebGL2RenderingContext,
        Yt = {
          gl: tt,
          program: Bt,
          call: kt,
          Kn: St,
          instances: Nt,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (gt.draws.push(Yt), Lt) try {
        const kt = function(tt) {
          const rt = [],
            Bt = new Map,
            kt = Math.min(16, tt.getParameter(Kt.j.MAX_VERTEX_ATTRIBS));
          for (let St = 0; St < kt; St++) {
            if (!tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const kt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Nt = tt.getVertexAttribOffset(St, Kt.j.VERTEX_ATTRIB_ARRAY_POINTER),
              gt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              Lt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_SIZE),
              Yt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Dt = "VERTEX_ATTRIB_ARRAY_INTEGER" in tt && tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              dt = "VERTEX_ATTRIB_ARRAY_DIVISOR" in tt ? tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Bt.set(St, {
              buffer: kt,
              offset: Nt,
              stride: gt
            }), rt.push(`@${St} buf#${(0,Kt.N)(kt)} +${Nt} stride ${gt} ${Lt}x0x${Yt.toString(16)}${Dt?" int":""} div ${dt}`)
          }
          return {
            lines: rt,
            byLocation: Bt
          }
        }(tt);
        if (Yt.attributes = kt.lines, "inst" === Bt.terrain) {
          const {
            group: St,
            chunk: Lt
          } = function(tt, rt, Bt) {
            const kt = rt.get(Kt.d),
              St = tt.getVertexAttrib(Kt.d, Kt.j.CURRENT_VERTEX_ATTRIB),
              Nt = kt ? `+${kt.offset}` : St ? Array.from(St).slice(0, 3).join(",") : "?";
            let gt = Bt.groups.get(Nt);
            return void 0 === gt && (gt = Bt.groups.size, Bt.groups.set(Nt, gt)), {
              group: gt,
              chunk: Nt
            }
          }(tt, kt.byLocation, gt);
          Yt.group = St, Yt.chunk = Lt;
          for (const tt of [Kt.G, Kt.o]) {
            var Dt;
            const rt = null === (Dt = kt.byLocation.get(tt)) || void 0 === Dt ? void 0 : Dt.buffer;
            rt && Yt.pages.push({
              kind: "buf",
              buffer: rt
            })
          }! function(tt, rt, Bt, kt, St, Nt, gt) {
            const Lt = kt.get(Kt.G),
              Yt = gt.parts.get(Nt);
            if (void 0 === Yt && gt.parts.size >= Kt.r) return;
            const Dt = Math.min(St, Kt.C, Kt.v - (null !== Yt && void 0 !== Yt ? Yt : 0));
            if (null === Lt || void 0 === Lt || !Lt.buffer || Dt <= 0) return;
            const dt = Pt(tt, rt, Bt);
            if (!dt) return;
            const xt = Lt.stride || 12,
              nt = Ft(tt, Lt.buffer, Lt.offset, (Dt - 1) * xt + 12),
              Ut = new DataView(nt.buffer),
              Mt = function(tt, rt) {
                const Bt = function(tt) {
                    const rt = Ct.get(tt);
                    if (void 0 !== rt && (null === rt || tt.isProgram(rt))) return rt;
                    Kt.K.inProbe = !0;
                    let Bt = null;
                    try {
                      Bt = ct(tt, pt, st, "fed", "the record feed")
                    } finally {
                      Kt.K.inProbe = !1
                    }
                    return Ct.set(tt, Bt), Bt
                  }(tt),
                  kt = Bt ? yt(tt, Bt, rt, (() => {
                    tt.drawArraysInstanced(Kt.j.POINTS, 0, 1, rt)
                  }), "decode probe input (the record feed)") : null;
                return kt ? new Uint32Array(kt.buffer) : null
              }(tt, Dt);
            Mt || gt.fed.failed++;
            const it = yt(tt, dt, 4 * Dt, (() => {
              tt.drawArraysInstanced(Kt.j.POINTS, 0, 4, Dt)
            }));
            if (!it) return;
            gt.parts.set(Nt, (null !== Yt && void 0 !== Yt ? Yt : 0) + Dt);
            for (let Wt = 0; Wt < Dt; Wt++) {
              const tt = Wt * xt,
                rt = [Ut.getUint32(tt, !0), Ut.getUint32(tt + 4, !0), Ut.getUint32(tt + 8, !0)],
                Bt = Mt ? [Mt[3 * Wt], Mt[3 * Wt + 1], Mt[3 * Wt + 2]] : rt;
              Mt && (gt.fed.records++, Bt.some(((tt, Bt) => tt !== rt[Bt])) && (gt.fed.differing++, gt.fed.first.length < 8 && gt.fed.first.push(`part ${Nt} instance ${Wt}: fed ${Bt.map(At).join(" ")} buffer ${rt.map(At).join(" ")}`)));
              for (let kt = 0; kt < 4; kt++) {
                const tt = 3 * (4 * Wt + kt);
                gt.vertices.push({
                  record: Bt,
                  slot: kt,
                  group: Nt,
                  gpu: [it[tt], it[tt + 1], it[tt + 2]]
                })
              }
            }
          }(tt, rt, Bt, kt.byLocation, Nt, St, gt)
        } else {
          const kt = Vt(tt, rt, 16),
            Nt = Vt(tt, rt, 8);
          for (const tt of [kt, Nt]) tt && Yt.pages.push({
            kind: "tex",
            texture: tt
          });
          kt && function(tt, rt, Bt, kt, St, Nt) {
            if (Nt.parts.size >= Kt.r) return;
            const gt = Pt(tt, rt, Bt);
            if (!gt) return;
            let Lt = 6 * Kt.v;
            const Yt = [];
            for (const [Ut, Mt] of St) {
              const tt = Math.min(Mt, Lt, Math.max(6, 6 * Math.floor(Kt.v / St.length)));
              tt > 0 && (Yt.push([Ut, tt]), Lt -= tt)
            }
            const Dt = Yt.reduce(((tt, rt) => {
                let [, Bt] = rt;
                return tt + Bt
              }), 0),
              dt = yt(tt, gt, Dt, (() => {
                for (const [rt, Bt] of Yt) tt.drawArrays(Kt.j.POINTS, rt, Bt)
              }));
            if (!dt) return;
            let xt = 0;
            for (const [Ut, Mt] of Yt) {
              const rt = Math.floor(Ut / 6),
                Bt = Math.floor((Ut + Mt - 1) / 6) - rt + 1,
                St = Tt(tt, kt, Kt.i, rt, Bt);
              for (let tt = Ut; tt < Ut + Mt; tt++, xt++) {
                var nt;
                const Bt = 4 * (Math.floor(tt / 6) - rt),
                  kt = [St[Bt], St[Bt + 1], St[Bt + 2]];
                Nt.parts.set(St[Bt + 3], (null !== (nt = Nt.parts.get(St[Bt + 3])) && void 0 !== nt ? nt : 0) + (tt % 6 === 0 ? 1 : 0)), Nt.vertices.push({
                  record: kt,
                  slot: Kt.h[tt % 6],
                  group: St[Bt + 3],
                  gpu: [dt[3 * xt], dt[3 * xt + 1], dt[3 * xt + 2]]
                })
              }
            }
          }(tt, rt, Bt, kt, St, gt)
        }
      } catch (dt) {
        wt(`decode probe failed on program ${(0,Kt.T)(Bt)}: ${String(dt)}`)
      }
    }

    function Pt(tt, rt, Bt) {
      if (void 0 !== Bt.probe) return Bt.probe && bt(tt, rt, Bt.probe), Bt.probe;
      Bt.probe = null, Kt.K.inProbe = !0;
      try {
        Bt.probe = function(tt, rt) {
          return ct(tt, (0, Kt.Q)(rt.vertex), rt.fragment, Kt.y, `program ${(0,Kt.T)(rt)}'s twin`)
        }(tt, Bt)
      } finally {
        Kt.K.inProbe = !1
      }
      return Bt.probe && bt(tt, rt, Bt.probe), Bt.probe
    }

    function ct(tt, rt, Bt, kt, St) {
      const Nt = [tt.createShader(Kt.j.VERTEX_SHADER), tt.createShader(Kt.j.FRAGMENT_SHADER)],
        gt = tt.createProgram();
      if (!gt || !Nt[0] || !Nt[1]) return null;
      tt.shaderSource(Nt[0], rt), tt.shaderSource(Nt[1], Bt);
      for (const Yt of Nt) tt.compileShader(Yt), tt.attachShader(gt, Yt);
      tt.transformFeedbackVaryings(gt, [kt], Kt.j.INTERLEAVED_ATTRIBS), tt.linkProgram(gt);
      for (const Yt of Nt) tt.deleteShader(Yt);
      var Lt;
      return tt.getProgramParameter(gt, Kt.j.LINK_STATUS) ? gt : (wt(`decode probe: ${St} failed to link: ${Ot(null!==(Lt=tt.getProgramInfoLog(gt))&&void 0!==Lt?Lt:"",300)}`), tt.deleteProgram(gt), null)
    }

    function bt(tt, rt, Bt) {
      const kt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORM_BLOCKS);
      for (let Lt = 0; Lt < kt; Lt++) {
        const kt = tt.getActiveUniformBlockName(rt, Lt),
          St = null === kt ? Kt.j.INVALID_INDEX : tt.getUniformBlockIndex(Bt, kt);
        St !== Kt.j.INVALID_INDEX && tt.uniformBlockBinding(Bt, St, tt.getActiveUniformBlockParameter(rt, Lt, Kt.j.UNIFORM_BLOCK_BINDING))
      }
      const St = tt.getParameter(Kt.j.CURRENT_PROGRAM);
      tt.useProgram(Bt);
      const Nt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORMS),
        gt = tt.getActiveUniforms(rt, [...Array(Nt).keys()], Kt.j.UNIFORM_BLOCK_INDEX);
      for (let Lt = 0; Lt < Nt; Lt++) {
        const kt = tt.getActiveUniform(rt, Lt);
        if (!kt || -1 !== gt[Lt]) continue;
        const St = kt.name.replace(/\[0\]$/, "");
        for (let Nt = 0; Nt < kt.size; Nt++) {
          const gt = kt.size > 1 ? `${St}[${Nt}]` : kt.name,
            Lt = tt.getUniformLocation(rt, gt),
            Yt = tt.getUniformLocation(Bt, gt);
          Lt && Yt && mt(tt, Yt, kt.type, tt.getUniform(rt, Lt))
        }
      }
      tt.useProgram(St)
    }

    function mt(tt, rt, Bt, kt) {
      const St = ArrayBuffer.isView(kt) ? Array.from(kt) : [Number(kt)];
      switch (Bt) {
        case Kt.j.FLOAT:
          return void tt.uniform1f(rt, St[0]);
        case Kt.j.FLOAT_VEC2:
          return void tt.uniform2fv(rt, St);
        case Kt.j.FLOAT_VEC3:
          return void tt.uniform3fv(rt, St);
        case Kt.j.FLOAT_VEC4:
          return void tt.uniform4fv(rt, St);
        case Kt.j.FLOAT_MAT3:
          return void tt.uniformMatrix3fv(rt, !1, St);
        case Kt.j.FLOAT_MAT4:
          return void tt.uniformMatrix4fv(rt, !1, St);
        case Kt.j.UNSIGNED_INT:
          return void tt.uniform1ui(rt, St[0]);
        case Kt.j.UNSIGNED_INT_VEC2:
          return void tt.uniform2uiv(rt, St);
        case Kt.j.UNSIGNED_INT_VEC3:
          return void tt.uniform3uiv(rt, St);
        case Kt.j.UNSIGNED_INT_VEC4:
          return void tt.uniform4uiv(rt, St);
        case Kt.j.INT_VEC2:
          return void tt.uniform2iv(rt, St);
        case Kt.j.INT_VEC3:
          return void tt.uniform3iv(rt, St);
        case Kt.j.INT_VEC4:
          return void tt.uniform4iv(rt, St);
        default:
          tt.uniform1i(rt, St[0])
      }
    }

    function yt(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Nt = tt.getParameter(Kt.j.CURRENT_PROGRAM),
        gt = tt.getParameter(Kt.j.TRANSFORM_FEEDBACK_BINDING),
        Lt = tt.getParameter(Kt.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Yt = tt.getParameter(Kt.j.COPY_READ_BUFFER_BINDING),
        Dt = tt.isEnabled(Kt.j.RASTERIZER_DISCARD),
        dt = tt.createTransformFeedback(),
        xt = tt.createBuffer();
      Kt.K.inProbe = !0;
      try {
        const Nt = tt.getError();
        Nt !== Kt.j.NO_ERROR && wt(`GL error 0x${Nt.toString(16)} pending before the decode probe (the renderer's)`), tt.useProgram(rt), tt.bindTransformFeedback(Kt.j.TRANSFORM_FEEDBACK, dt), tt.bindBuffer(Kt.j.TRANSFORM_FEEDBACK_BUFFER, xt), tt.bufferData(Kt.j.TRANSFORM_FEEDBACK_BUFFER, 12 * Bt, Kt.j.STREAM_READ), tt.bindBufferBase(Kt.j.TRANSFORM_FEEDBACK_BUFFER, 0, xt), tt.enable(Kt.j.RASTERIZER_DISCARD), tt.beginTransformFeedback(Kt.j.POINTS), kt(), tt.endTransformFeedback(), tt.bindBufferBase(Kt.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const gt = tt.getError();
        if (gt !== Kt.j.NO_ERROR) return wt(`${St}: GL error 0x${gt.toString(16)} on the feedback draw`), null;
        const Lt = new Float32Array(3 * Bt);
        return tt.bindBuffer(Kt.j.COPY_READ_BUFFER, xt), tt.getBufferSubData(Kt.j.COPY_READ_BUFFER, 0, Lt), Lt
      } finally {
        Dt || tt.disable(Kt.j.RASTERIZER_DISCARD), tt.bindTransformFeedback(Kt.j.TRANSFORM_FEEDBACK, gt), tt.bindBuffer(Kt.j.TRANSFORM_FEEDBACK_BUFFER, Lt), tt.bindBuffer(Kt.j.COPY_READ_BUFFER, Yt), tt.deleteTransformFeedback(dt), tt.deleteBuffer(xt), tt.useProgram(Nt), Kt.K.inProbe = !1
      }
    }

    function Ft(tt, rt, Bt, kt) {
      const St = tt.getParameter(Kt.j.COPY_READ_BUFFER_BINDING),
        Nt = new Uint8Array(kt);
      return tt.bindBuffer(Kt.j.COPY_READ_BUFFER, rt), tt.getBufferSubData(Kt.j.COPY_READ_BUFFER, Bt, Nt), tt.bindBuffer(Kt.j.COPY_READ_BUFFER, St), Nt
    }
    const pt = `#version 300 es\nlayout(location = ${Kt.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      st = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Ct = new WeakMap;

    function Vt(tt, rt, Bt) {
      const kt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORMS),
        St = tt.getParameter(Kt.j.ACTIVE_TEXTURE);
      try {
        for (let St = 0; St < kt; St++) {
          const kt = tt.getActiveUniform(rt, St);
          if ((null === kt || void 0 === kt ? void 0 : kt.type) !== Kt.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const Nt = tt.getUniformLocation(rt, kt.name),
            gt = Nt ? tt.getUniform(rt, Nt) : -1;
          if (gt < 0) continue;
          tt.activeTexture(Kt.j.TEXTURE0 + gt);
          const Lt = tt.getParameter(Kt.j.TEXTURE_BINDING_2D);
          if (Lt && Kt.I.get(Lt) === Bt) return Lt
        }
        return null
      } finally {
        tt.activeTexture(St)
      }
    }

    function Tt(tt, rt, Bt, kt, St) {
      const Nt = new Uint32Array(4 * St),
        gt = tt.getParameter(Kt.j.READ_FRAMEBUFFER_BINDING),
        Lt = tt.createFramebuffer();
      tt.bindFramebuffer(Kt.j.READ_FRAMEBUFFER, Lt), tt.framebufferTexture2D(Kt.j.READ_FRAMEBUFFER, Kt.j.COLOR_ATTACHMENT0, Kt.j.TEXTURE_2D, rt, 0);
      try {
        let rt = 0;
        for (; rt < St;) {
          const gt = kt + rt,
            Lt = gt % Bt,
            Yt = Math.min(St - rt, Bt - Lt);
          tt.readPixels(Lt, Math.floor(gt / Bt), Yt, 1, Kt.j.RGBA_INTEGER, Kt.j.UNSIGNED_INT, Nt.subarray(4 * rt, 4 * (rt + Yt))), rt += Yt
        }
      } finally {
        tt.bindFramebuffer(Kt.j.READ_FRAMEBUFFER, gt), tt.deleteFramebuffer(Lt)
      }
      return Nt
    }

    function ut(tt, rt, Bt) {
      let kt = 0,
        St = 0;
      for (let Yt = 0; Yt < rt.bytes.length; Yt += Kt.k) {
        kt++;
        const tt = Math.min(Yt + Kt.k, rt.bytes.length);
        Wt(rt.bytes.subarray(Yt, tt)) !== Wt(Bt.subarray(Yt, tt)) && St++
      }
      const Nt = `${tt} ${rt.bytes.length} B cpu ${Wt(rt.bytes).toString(16)} gpu ${Wt(Bt).toString(16)}, ${St}/${kt} blocks differ${rt.missed?`, ${rt.missed} GPU-side writes uncopied`:""}`;
      if (0 === St) return Nt;
      const {
        count: gt,
        offsets: Lt
      } = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const kt = Math.min(tt.length, rt.length);
        let St = Math.abs(tt.length - rt.length);
        const Nt = [];
        for (let gt = 0; gt < kt; gt++) tt[gt] !== rt[gt] && (St++, Nt.length < Bt && Nt.push(gt));
        return {
          count: St,
          offsets: Nt
        }
      }(rt.bytes, Bt);
      return ht([`${Nt}: ${gt} bytes differ`, ...Lt.map((tt => `  +${tt}: cpu ${ft(rt.bytes,tt)} | gpu ${ft(Bt,tt)}`))].join("\n")), `${Nt}: ${gt} bytes differ, first at ${Lt.join(", ")} (context in the saved file)`
    }

    function Jt(tt) {
      if (0 === tt.vertices.length) return void wt(`decode probe (${tt.reason}): no terrain draw probed (${tt.draws.length} seen)`);
      const rt = function(tt) {
          const rt = new Map;
          for (const kt of tt) {
            const tt = rt.get(kt.group);
            tt ? tt.push(kt) : rt.set(kt.group, [kt])
          }
          const Bt = {
            vertices: tt.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [kt, St] of rt) {
            const tt = new Map,
              rt = St.map((rt => {
                const Bt = Ut(rt.record, rt.slot),
                  kt = [rt.gpu[0] - Bt[0], rt.gpu[1] - Bt[1], rt.gpu[2] - Bt[2]],
                  St = kt.map((tt => Math.round(64 * tt))).join(","),
                  Nt = tt.get(St);
                return Nt ? Nt.count++ : tt.set(St, {
                  count: 1,
                  offset: kt
                }), Bt
              }));
            let Nt = [0, 0, 0],
              gt = 0;
            for (const Bt of tt.values()) Bt.count > gt && (gt = Bt.count, Nt = Bt.offset);
            Bt.translations.set(kt, Nt), St.forEach(((tt, kt) => {
              var St;
              const gt = [rt[kt][0] + Nt[0], rt[kt][1] + Nt[1], rt[kt][2] + Nt[2]];
              if (gt.every(((rt, Bt) => {
                  return kt = tt.gpu[Bt], St = rt, Math.abs(kt - St) <= Math.max(.001, 1e-6 * Math.abs(St));
                  var kt, St
                }))) return;
              Bt.mismatches++, Bt.byDirection[Lt(tt.record[2])]++, Bt.byDiagonal[Yt(tt.record[2])]++;
              const Dt = Mt(tt.record);
              Bt.byBand[Dt] = (null !== (St = Bt.byBand[Dt]) && void 0 !== St ? St : 0) + 1, Bt.first.length < it && Bt.first.push({
                ...tt,
                expected: gt
              })
            }))
          }
          return Bt
        }(tt.vertices),
        Bt = rt.byDirection.map(((tt, rt) => tt ? `${gt[rt]} ${tt}` : "")).filter(Boolean).join(" "),
        kt = Object.entries(rt.byBand).map((tt => {
          let [rt, Bt] = tt;
          return `${rt}: ${Bt}`
        })).join(" ");
      if (wt(`decode probe (${tt.reason}): ${rt.mismatches}/${rt.vertices} vertices differ from the CPU decode over ${tt.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (rt.mismatches ? ` by direction [${Bt}] diagonal [0: ${rt.byDiagonal[0]} 1: ${rt.byDiagonal[1]}] extent [${kt}]` : "")), tt.fed.records > 0 || tt.fed.failed > 0) {
        wt(`decode probe input: ${tt.fed.differing}/${tt.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (tt.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (tt.fed.failed ? `; the feed failed on ${tt.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const rt of tt.fed.first) wt(`  ${rt}`)
      }
      for (const St of rt.first) {
        const [tt, rt, Bt] = St.record;
        wt(`  mismatch part ${St.group} r0 ${tt.toString(16)} r1 ${rt.toString(16)} r2 ${Bt.toString(16)} slot ${St.slot} (${gt[Lt(Bt)]}): expected ${St.expected.map(qt).join(",")} gpu ${St.gpu.map(qt).join(",")}`)
      }
      ht(`decode probe translations: ${[...rt.translations].map((tt=>{let[rt,Bt]=tt;return`${rt}: ${Bt.map(qt).join(",")}`})).join("; ")}`)
    }

    function At(tt) {
      return tt.toString(16)
    }

    function qt(tt) {
      return Number.isInteger(tt) ? String(tt) : tt.toFixed(3)
    }

    function zt(tt) {
      return null !== Kt.K.pendingCheck ? Promise.resolve() : new Promise((rt => {
        let Bt = !1;
        const kt = {
          reason: tt,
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
        Kt.K.pendingCheck = kt;
        const St = () => {
            Kt.K.pendingCheck = null;
            try {
              ! function(tt) {
                wt(`draw ranges (${tt.reason}): ${tt.terrainDraws} terrain draws in the frame, the first ${tt.draws.length} here`);
                for (const rt of tt.draws) {
                  const tt = rt.Kn.slice(0, 8).map((tt => {
                      let [rt, Bt] = tt;
                      return `${rt}+${Bt}`
                    })).join(" "),
                    Bt = rt.Kn.length > 8 ? ` (+${rt.Kn.length-8} ranges)` : "";
                  wt(`  ${(0,Kt.T)(rt.program)} ${rt.program.terrain} ${rt.call} ${tt}${Bt} x${rt.instances}${rt.group>=0?` part ${rt.group} chunk ${rt.chunk}`:""} | ${rt.attributes.join(" | ")}`)
                }
              }(kt), Jt(kt);
              kt.draws.some((tt => "undefined" !== typeof WebGL2RenderingContext && tt.gl instanceof WebGL2RenderingContext)) || 0 === kt.draws.length ? function(tt) {
                const rt = [],
                  Bt = new Map;
                for (const kt of tt)
                  if ("undefined" !== typeof WebGL2RenderingContext && kt.gl instanceof WebGL2RenderingContext)
                    for (const tt of kt.pages) Bt.set("buf" === tt.kind ? tt.buffer : tt.texture, {
                      page: tt,
                      gl: kt.gl
                    });
                for (const [kt, {
                    page: St,
                    gl: Nt
                  }] of Bt) {
                  const tt = Kt.U.get(kt);
                  if (!tt) {
                    rt.push(`${St.kind}#${(0,Kt.N)(kt)}: no CPU copy (${Kt.K.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === St.kind) {
                    rt.push(ut(`buf#${tt.id}`, tt, Ft(Nt, St.buffer, 0, tt.bytes.length)));
                    continue
                  }
                  const Bt = Tt(Nt, St.texture, tt.width, 0, tt.width * tt.height),
                    gt = 16 === tt.texelBytes ? new Uint8Array(Bt.buffer) : new Uint8Array(new Uint16Array(Bt).buffer);
                  rt.push(ut(`tex#${tt.id} (${16===tt.texelBytes?"records":"light"})`, tt, gt))
                }
                for (const kt of rt) wt(`page readback ${kt}`)
              }(kt.draws) : wt("page readback: none on WebGL1 (no buffer readback)")
            } catch (tt) {
              wt(`check failed: ${String(tt)}`)
            }
            rt()
          },
          Nt = () => {
            if (kt.draws.length > 0 && !Bt) return Bt = !0, void setTimeout(St, 0);
            Bt || requestAnimationFrame(Nt)
          };
        requestAnimationFrame(Nt), setTimeout((() => {
          Bt || (Bt = !0, St())
        }), 5e3)
      }))
    }
    var lt = Bt(7803);
    let ot = !1;
    const et = new WeakMap,
      Ht = new WeakMap,
      vt = new WeakMap,
      It = {
        gl: 0,
        lost: 0
      };
    let Gt = {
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
      Rt = {
        buffer: 0,
        texture: 0
      },
      Et = 0;

    function tr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (tt instanceof ArrayBuffer) return new Uint8Array(tt, rt, Bt || void 0);
      if (!ArrayBuffer.isView(tt)) return null;
      const kt = "BYTES_PER_ELEMENT" in tt ? tt.BYTES_PER_ELEMENT : 1,
        St = tt.byteOffset + rt * kt,
        Nt = Bt ? Bt * kt : tt.byteLength - rt * kt;
      return new Uint8Array(tt.buffer, St, Math.max(0, Nt))
    }

    function rr(tt, rt) {
      const Bt = function(tt) {
        switch (tt) {
          case Kt.j.ARRAY_BUFFER:
            return Kt.j.ARRAY_BUFFER_BINDING;
          case Kt.j.ELEMENT_ARRAY_BUFFER:
            return Kt.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case Kt.j.COPY_READ_BUFFER:
            return Kt.j.COPY_READ_BUFFER_BINDING;
          case Kt.j.COPY_WRITE_BUFFER:
            return Kt.j.COPY_WRITE_BUFFER_BINDING;
          case Kt.j.UNIFORM_BUFFER:
            return Kt.j.UNIFORM_BUFFER_BINDING;
          case Kt.j.PIXEL_UNPACK_BUFFER:
            return Kt.j.PIXEL_UNPACK_BUFFER_BINDING;
          case Kt.j.TRANSFORM_FEEDBACK_BUFFER:
            return Kt.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(rt);
      return Bt ? tt.getParameter(Bt) : null
    }

    function Br(tt) {
      const rt = Kt.U.get(tt);
      rt && (Kt.K.shadowBytes -= rt.bytes.length, Kt.U.delete(tt))
    }

    function kr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Br(tt), Kt.K.shadowBytes + rt > Kt.H ? Kt.K.uncopied++ : (Kt.K.shadowBytes += rt, Kt.U.set(tt, {
        id: (0, Kt.N)(tt),
        bytes: new Uint8Array(rt),
        width: Bt,
        height: kt,
        texelBytes: St,
        missed: 0
      }))
    }

    function Sr(tt, rt) {
      for (const Bt of ["deleteBuffer", "deleteTexture"])(0, lt.f)(tt, Bt, (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return Bt[0] && Br(Bt[0]), (0, lt.e)(tt, this, Bt)
      }));
      (0, lt.f)(tt, "shaderSource", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return Bt[0] && "string" === typeof Bt[1] && et.set(Bt[0], Bt[1]), (0, lt.e)(tt, this, Bt)
      })), (0, lt.f)(tt, "attachShader", (tt => function() {
        for (var rt, Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        const Nt = kt[0],
          gt = null !== (rt = Ht.get(Nt)) && void 0 !== rt ? rt : [];
        return gt.push(kt[1]), Ht.set(Nt, gt), (0, lt.e)(tt, this, kt)
      })), (0, lt.f)(tt, "linkProgram", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        return Kt.K.inProbe || function(tt, rt) {
          var Bt, kt, St;
          "undefined" !== typeof HTMLCanvasElement && tt.canvas instanceof HTMLCanvasElement && function(tt) {
            if (dr.has(tt)) return;
            dr.add(tt);
            for (const rt of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) tt.addEventListener(rt, (tt => {
              It.lost < lt.b && (It.lost++, wt(`${rt}${"statusMessage"in tt?`: ${String(tt.statusMessage)}`:""}`))
            }))
          }(tt.canvas);
          Kt.K.context ??= tt;
          const Nt = null !== (Bt = Ht.get(rt)) && void 0 !== Bt ? Bt : [];
          let gt = "",
            Lt = "";
          for (const dt of Nt) {
            var Yt;
            const tt = null !== (Yt = et.get(dt)) && void 0 !== Yt ? Yt : "";
            /\bgl_Position\b/.test(tt) ? gt = tt : Lt = tt
          }
          const Dt = {
            id: (0, Kt.N)(rt),
            name: null !== (kt = null === (St = Kt.E.exec(gt)) || void 0 === St ? void 0 : St[1]) && void 0 !== kt ? kt : null,
            gl: tt,
            vertex: gt,
            fragment: Lt,
            terrain: gr(gt),
            checked: !1,
            firstDraw: !1
          };
          if (vt.set(rt, Dt), Kt.O.push([rt, Dt]), null !== Dt.terrain) {
            const rt = Nt.map((rt => {
              var Bt;
              return null !== (Bt = tt.getShaderInfoLog(rt)) && void 0 !== Bt ? Bt : ""
            })).filter((tt => "" !== tt.trim()));
            rt.length > 0 && ht(`program ${(0,Kt.T)(Dt)} (${Dt.terrain}) shader logs:\n${Ot(rt.join("\n"))}`)
          }
        }(this, Bt[0]), St
      })), (0, lt.f)(tt, "bufferData", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        if (!Kt.K.inProbe) {
          const tt = rr(this, Bt[0]);
          if (tt) {
            var Nt, gt, Lt;
            const rt = "number" === typeof Bt[1] ? null : tr(Bt[1], null !== (Nt = Bt[3]) && void 0 !== Nt ? Nt : 0, null !== (gt = Bt[4]) && void 0 !== gt ? gt : 0);
            var Yt;
            if (kr(tt, "number" === typeof Bt[1] ? Bt[1] : null !== (Lt = null === rt || void 0 === rt ? void 0 : rt.length) && void 0 !== Lt ? Lt : 0), rt) null === (Yt = Kt.U.get(tt)) || void 0 === Yt || Yt.bytes.set(rt)
          }
        }
        return St
      })), (0, lt.f)(tt, "bufferSubData", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        if (!Kt.K.inProbe) {
          var Nt, gt;
          const tt = rr(this, Bt[0]),
            rt = tt ? Kt.U.get(tt) : void 0,
            kt = tr(Bt[2], null !== (Nt = Bt[3]) && void 0 !== Nt ? Nt : 0, null !== (gt = Bt[4]) && void 0 !== gt ? gt : 0);
          if (rt && kt) {
            const tt = Bt[1];
            rt.bytes.set(kt.subarray(0, Math.max(0, rt.bytes.length - tt)), tt), Nr("buffer", rt, tt, kt.length)
          }
        }
        return St
      })), rt && ((0, lt.f)(tt, "copyBufferSubData", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        if (!Kt.K.inProbe) {
          const [tt, rt, kt, St, Nt] = Bt, gt = rr(this, tt), Lt = rr(this, rt), Yt = gt ? Kt.U.get(gt) : void 0, Dt = Lt ? Kt.U.get(Lt) : void 0;
          Dt && (Yt ? Dt.bytes.set(Yt.bytes.slice(kt, kt + Nt), St) : Dt.missed++)
        }
        return St
      })), (0, lt.f)(tt, "texStorage2D", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt),
          [, , Nt, gt, Lt] = Bt;
        if (!Kt.K.inProbe && (Nt === Kt.j.RGBA32UI || Nt === Kt.j.RGBA16UI)) {
          const tt = this.getParameter(Kt.j.TEXTURE_BINDING_2D),
            rt = Nt === Kt.j.RGBA32UI ? 16 : 8;
          tt && (Kt.I.set(tt, rt), kr(tt, gt * Lt * rt, gt, Lt, rt))
        }
        return St
      })), (0, lt.f)(tt, "texSubImage2D", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        return !Kt.K.inProbe && Bt.length >= 9 && Bt[0] === Kt.j.TEXTURE_2D && 0 === Bt[1] && function(tt, rt) {
          var Bt;
          const kt = tt.getParameter(Kt.j.TEXTURE_BINDING_2D),
            St = kt ? Kt.U.get(kt) : void 0;
          if (!St) return;
          const [, , Nt, gt, Lt, Yt] = rt;
          let Dt = tr(rt[8], null !== (Bt = rt[9]) && void 0 !== Bt ? Bt : 0);
          if (null === Dt && "number" === typeof rt[8]) {
            const Bt = rr(tt, Kt.j.PIXEL_UNPACK_BUFFER),
              kt = Bt ? Kt.U.get(Bt) : void 0;
            Dt = kt ? kt.bytes.subarray(rt[8]) : null
          }
          if (null === Dt) return void St.missed++;
          const dt = tt.getParameter(Kt.j.UNPACK_ROW_LENGTH) || Lt,
            xt = tt.getParameter(Kt.j.UNPACK_SKIP_ROWS),
            nt = tt.getParameter(Kt.j.UNPACK_SKIP_PIXELS),
            Ut = St.texelBytes;
          for (let Mt = 0; Mt < Yt; Mt++) {
            const tt = ((xt + Mt) * dt + nt) * Ut,
              rt = ((gt + Mt) * St.width + Nt) * Ut;
            St.bytes.set(Dt.subarray(tt, tt + Lt * Ut), rt)
          }
          Nr("texture", St, (gt * St.width + Nt) * Ut, Lt * Yt * Ut)
        }(this, Bt), St
      })), (0, lt.f)(tt, "copyTexSubImage2D", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = Bt[0] === Kt.j.TEXTURE_2D ? this.getParameter(Kt.j.TEXTURE_BINDING_2D) : null,
          Nt = St ? Kt.U.get(St) : void 0;
        return Nt && Nt.missed++, (0, lt.e)(tt, this, Bt)
      })));
      for (const Bt of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, lt.f)(tt, Bt, (tt => function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        const Nt = (0, lt.e)(tt, this, kt);
        return Kt.K.inProbe || Yr(this, Bt, kt), Nt
      }));
      (0, lt.f)(tt, "getExtension", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        const St = (0, lt.e)(tt, this, Bt);
        return St && "object" === typeof St && function(tt, rt, Bt) {
          const kt = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(rt in kt) || Bt.bloxdRenderDebug) return;
          Bt.bloxdRenderDebug = !0;
          for (const St of kt[rt]) {
            const rt = Bt[St];
            "function" === typeof rt && (Bt[St] = function() {
              for (var kt = arguments.length, Nt = new Array(kt), gt = 0; gt < kt; gt++) Nt[gt] = arguments[gt];
              const Lt = (0, lt.e)(rt, Bt, Nt);
              return Kt.K.inProbe || Yr(tt, St, Nt), Lt
            })
          }
        }(this, Bt[0], St), St
      }))
    }

    function Nr(tt, rt, Bt, kt) {
      Rt[tt] += kt, Et < 32 && rt.bytes.length >= 1 << 20 && (Et++, ht(`upload ${tt} #${rt.id} +${Bt} ${kt} B`))
    }

    function gr(tt) {
      if (!tt.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(tt) || /in uvec3 _p2vs_location0\b/.test(tt) ? "inst" : "tex"
    }

    function Lr(tt, rt, Bt) {
      var kt;
      if (Bt.checked) return;
      Bt.checked = !0;
      const St = tt.getProgramParameter(rt, Kt.j.LINK_STATUS),
        Nt = (null !== (kt = tt.getProgramInfoLog(rt)) && void 0 !== kt ? kt : "").trim();
      var gt;
      null === Bt.terrain && St || (wt(`program ${(0,Kt.T)(Bt)} ${null!==(gt=Bt.terrain)&&void 0!==gt?gt:"other"} link ${St?"ok":"FAILED"}${Nt?`: ${Ot(Nt,300)}`:""}`), Nt && ht(`program ${(0,Kt.T)(Bt)} link log:\n${Ot(Nt)}`))
    }

    function Yr(tt, rt, Bt) {
      var kt;
      const St = tt.getParameter(Kt.j.CURRENT_PROGRAM),
        Nt = St ? vt.get(St) : void 0;
      if (!St || !Nt) return;
      const gt = null !== (kt = Nt.terrain) && void 0 !== kt ? kt : "other",
        {
          Kn: Lt,
          instances: Yt
        } = function(tt, rt) {
          switch (tt) {
            case "drawArrays":
              return {
                Kn: [
                  [rt[1], rt[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Kn: [
                  [rt[1], rt[2]]
                ], instances: rt[3]
              };
            case "drawElements":
              return {
                Kn: [
                  [0, rt[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Kn: [
                  [0, rt[1]]
                ], instances: rt[4]
              };
            case "multiDrawArraysWEBGL": {
              const tt = rt[1],
                Bt = rt[3],
                kt = rt[2],
                St = rt[4],
                Nt = [];
              for (let gt = 0; gt < rt[5]; gt++) Nt.push([tt[kt + gt], Bt[St + gt]]);
              return {
                Kn: Nt,
                instances: 1
              }
            }
            default:
              return {
                Kn: [], instances: 0
              }
          }
        }(rt, Bt),
        Dt = "inst" === Nt.terrain ? Yt : Lt.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return tt + Bt
        }), 0) / 6;
      if (Gt[gt].draws++, Gt[gt].faces += Dt, null === Nt.terrain) return;
      if (Kt.K.context = tt, !Nt.firstDraw) {
        Nt.firstDraw = !0, Lr(tt, St, Nt), Dr || (Dr = !0, wt(function(tt) {
          var rt;
          const Bt = tt.getParameter(Kt.j.DEPTH_FUNC),
            kt = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let St = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in tt && tt.getParameter(Kt.j.DRAW_FRAMEBUFFER_BINDING)) {
            const rt = tt;
            St = rt.getFramebufferAttachmentParameter(Kt.j.DRAW_FRAMEBUFFER, Kt.j.DEPTH_ATTACHMENT, Kt.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(rt.getFramebufferAttachmentParameter(Kt.j.DRAW_FRAMEBUFFER,Kt.j.DEPTH_ATTACHMENT,Kt.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(rt.getFramebufferAttachmentParameter(Kt.j.DRAW_FRAMEBUFFER,Kt.j.DEPTH_ATTACHMENT,Kt.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Nt = tt.getParameter(Kt.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(rt=kt[Bt])&&void 0!==rt?rt:`0x${Bt.toString(16)}`} clear ${Nt}${516===Bt||518===Bt?" (reverse-Z)":""}, samples ${String(tt.getParameter(Kt.j.SAMPLES))}, ${St}`
        }(tt)));
        const Bt = tt.getError();
        Bt !== Kt.j.NO_ERROR && It.gl < lt.b && (It.gl++, wt(`GL error 0x${Bt.toString(16)} after program ${(0,Kt.T)(Nt)}'s first terrain draw (${rt})`))
      }
      const dt = Kt.K.pendingCheck;
      null !== dt && (dt.terrainDraws++, dt.draws.length < lt.c && jt(tt, St, Nt, rt, Lt, Yt))
    }
    let Dr = !1;
    const dr = new WeakSet;
    var xr = Bt(7088),
      nr = Bt(7811);
    const Ur = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Mr = !1;
    const ir = new WeakSet,
      Wr = new WeakMap,
      fr = new WeakMap,
      Kr = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Zr = 0,
      Xr = !1,
      Qr = null,
      wr = {
        draws: 0,
        faces: 0
      };

    function hr(tt) {
      const rt = globalThis[tt];
      return null === rt || void 0 === rt ? void 0 : rt.prototype
    }

    function Or(tt) {
      return tt && "function" === typeof tt[Symbol.iterator] ? [...tt].sort().join(" ") : ""
    }

    function jr(tt, rt) {
      const Bt = null !== tt && void 0 !== tt ? tt : {},
        kt = null !== rt && void 0 !== rt ? rt : Object.keys(Object.getPrototypeOf(Bt)).concat(Object.keys(Bt));
      return [...new Set(kt)].filter((tt => "number" === typeof Bt[tt])).map((tt => `${tt} ${String(Bt[tt])}`)).join(", ")
    }

    function Pr(tt, rt) {
      var Bt;
      const kt = null !== (Bt = rt.vertex) && void 0 !== Bt ? Bt : {};
      if (kt.module && ir.has(kt.module)) {
        var St;
        const Bt = String(null !== (St = kt.entryPoint) && void 0 !== St ? St : "");
        if (Bt.startsWith("vs_packed") && Wr.set(tt, Bt), !Xr) {
          var Nt, gt, Lt, Yt, Dt;
          Xr = !0;
          const tt = null !== (Nt = rt.depthStencil) && void 0 !== Nt ? Nt : {},
            kt = null !== (gt = rt.multisample) && void 0 !== gt ? gt : {},
            St = String(null !== (Lt = tt.depthCompare) && void 0 !== Lt ? Lt : "");
          wt(`WebGPU terrain pipeline ${Bt}: depth ${String(null!==(Yt=tt.format)&&void 0!==Yt?Yt:"none")} ${St}${St.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Dt=kt.count)&&void 0!==Dt?Dt:1)}`)
        }
      }
    }

    function cr(tt) {
      (0, lt.f)(tt, "setPipeline", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return fr.set(this, Bt[0]), (0, lt.e)(tt, this, Bt)
      }));
      for (const rt of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, lt.f)(tt, rt, (tt => function() {
        const Bt = fr.get(this),
          kt = Bt ? Wr.get(Bt) : void 0;
        for (var St = arguments.length, Nt = new Array(St), gt = 0; gt < St; gt++) Nt[gt] = arguments[gt];
        return void 0 !== kt && br(rt, kt, Nt), (0, lt.e)(tt, this, Nt)
      }))
    }

    function br(tt, rt, Bt) {
      var kt;
      (wr.draws++, "draw" === tt || "drawIndexed" === tt) && (wr.faces += Bt[0] * (null !== (kt = Bt[1]) && void 0 !== kt ? kt : 1) / 6);
      if (null !== Qr && Qr.length < lt.c) {
        const kt = ("draw" === tt ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === tt ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((rt, kt) => {
          const St = tt.endsWith("Indirect") ? Bt[1] : Bt[kt];
          return `${rt} ${String(null!==St&&void 0!==St?St:"instances"===rt?1:0)}`
        }));
        Qr.push(`  ${rt} ${tt} ${kt.join(" ")}`)
      }
    }

    function mr() {
      if (Mr || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Mr = !0, (0, lt.f)(hr("GPU"), "requestAdapter", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return (0, lt.e)(tt, this, Bt).then((tt => {
          var rt;
          tt ? function(tt) {
            var rt;
            const Bt = null !== (rt = tt.info) && void 0 !== rt ? rt : {};
            wt(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var rt;return`${tt} "${String(null!==(rt=Bt[tt])&&void 0!==rt?rt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), wt(`WebGPU adapter features ${Or(tt.features)}`), wt(`WebGPU adapter limits ${jr(tt.limits,Ur)}`), ht(`WebGPU adapter all limits ${jr(tt.limits,null)}`)
          }(tt) : wt(`WebGPU requestAdapter(${JSON.stringify(null!==(rt=Bt[0])&&void 0!==rt?rt:{})}) gave none`);
          return tt
        }))
      })), (0, lt.f)(hr("GPUAdapter"), "requestDevice", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return (0, lt.e)(tt, this, Bt).then((tt => (function(tt) {
          wt(`WebGPU device features ${Or(tt.features)}`), wt(`WebGPU device limits ${jr(tt.limits,Ur)}`), tt.addEventListener("uncapturederror", (tt => {
            if (Kr.uncaptured < lt.b) {
              var rt, Bt, kt;
              Kr.uncaptured++;
              const St = tt.error;
              wt(`WebGPU uncaptured ${null!==(rt=null===St||void 0===St||null===(Bt=St.constructor)||void 0===Bt?void 0:Bt.name)&&void 0!==rt?rt:"error"}: ${Ot(String(null!==(kt=null===St||void 0===St?void 0:St.message)&&void 0!==kt?kt:""),600)}`)
            }
          }));
          const rt = tt.lost;
          null === rt || void 0 === rt || rt.then((tt => {
            var rt;
            wt(`WebGPU device lost (${String(tt.reason)}): ${Ot(String(null!==(rt=tt.message)&&void 0!==rt?rt:""),600)}`)
          }))
        }(tt), tt)), (tt => {
          throw wt(`WebGPU requestDevice failed: ${String(tt)}`), tt
        }))
      }));
      const tt = hr("GPUDevice");
      (0, lt.f)(tt, "createShaderModule", (tt => function() {
        for (var rt, Bt, kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
        const gt = (0, lt.e)(tt, this, St);
        return function(tt, rt) {
          const Bt = rt.includes("decodeQuad");
          Bt && ir.add(tt);
          const kt = tt.getCompilationInfo;
          null === kt || void 0 === kt || kt.call(tt).then((tt => {
            if (0 === tt.messages.length && !Bt) return;
            const rt = {};
            for (const Bt of tt.messages) {
              var kt;
              rt[String(Bt.type)] = (null !== (kt = rt[String(Bt.type)]) && void 0 !== kt ? kt : 0) + 1
            }
            const St = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
            Kr.compile < lt.b && (Kr.compile++, wt(`WebGPU ${Bt?"terrain ":""}shader module compiled: ${JSON.stringify(rt)}${St?` first: ${Ot(St.split("\n")[0],300)}`:""}`)), St && ht(`WebGPU shader module messages:\n${Ot(St)}`)
          }))
        }(gt, String(null !== (rt = (null !== (Bt = St[0]) && void 0 !== Bt ? Bt : {}).code) && void 0 !== rt ? rt : "")), gt
      })), (0, lt.f)(tt, "createRenderPipeline", (tt => function() {
        for (var rt, Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        const Nt = (0, lt.e)(tt, this, kt);
        return Pr(Nt, null !== (rt = kt[0]) && void 0 !== rt ? rt : {}), Nt
      })), (0, lt.f)(tt, "createRenderPipelineAsync", (tt => function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return (0, lt.e)(tt, this, Bt).then((tt => {
          var rt;
          return Pr(tt, null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}), tt
        }), (tt => {
          var rt;
          throw function(tt, rt) {
            var Bt, kt, St;
            if (Kr.rejected >= lt.b) return;
            Kr.rejected++;
            const {
              reason: Nt,
              message: gt
            } = null !== rt && void 0 !== rt ? rt : {}, Lt = String(null !== (Bt = (null !== (kt = tt.vertex) && void 0 !== kt ? kt : {}).entryPoint) && void 0 !== Bt ? Bt : "");
            wt(`WebGPU pipeline "${String(null!==(St=tt.label)&&void 0!==St?St:"")}" ${Lt} rejected (${String(null!==Nt&&void 0!==Nt?Nt:"no reason")}): ${Ot(String(null!==gt&&void 0!==gt?gt:rt),600)}`)
          }(null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}, tt), tt
        }))
      })), (0, lt.f)(hr("GPUCanvasContext"), "configure", (tt => function() {
        for (var rt, Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        const Nt = null !== (rt = kt[0]) && void 0 !== rt ? rt : {};
        var gt, Lt;
        Zr++ < 3 && wt(`WebGPU canvas ${String(Nt.format)} ${String(null!==(gt=Nt.colorSpace)&&void 0!==gt?gt:"srgb")} alpha ${String(null!==(Lt=Nt.alphaMode)&&void 0!==Lt?Lt:"opaque")}`);
        return (0, lt.e)(tt, this, kt)
      })), cr(hr("GPURenderPassEncoder")), cr(hr("GPURenderBundleEncoder"))
    }
    const yr = 1e4,
      Fr = 6e4,
      pr = 5e3,
      ar = 3e3,
      sr = 100;
    let Cr = null,
      Vr = !1,
      Tr = {
        ...xr.c
      },
      ur = !1,
      Jr = null,
      Ar = 0,
      qr = () => {};
    const zr = new Promise((tt => {
      qr = tt
    }));

    function lr() {
      var tt;
      Vr || (Vr = !0, Tr = Object.assign(window.bloxdRenderDebug ??= {
        ...xr.c
      }, {
        faceCull: "0" === (0, Nt.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (tt = (0, Nt.m)("adrenoProbe")) && void 0 !== tt ? tt : ""
      }), wt("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ot || "undefined" === typeof window || (ot = !0, "undefined" !== typeof WebGL2RenderingContext && Sr(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Sr(WebGLRenderingContext.prototype, !1)), mr(), (0, Nt.c)("renderProbe", (() => {
        Gr("console")
      })), vr(), setInterval(Er, pr))
    }

    function or(tt) {
      var rt, Bt;
      lr(), Cr = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : null;
      const kt = `, renderer param ${null!==(Bt=(0,Nt.m)("renderer"))&&void 0!==Bt?Bt:"none"}, faceCull ${"0"===Tr.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Tr.adrenoProbe||"none"}`;
      wt(`${(0,nr.e)(tt)}${null===tt?"":kt}`)
    }

    function er() {
      const tt = performance.now(),
        rt = Hr(zr, yr, Fr).then((rt => Gr(`${Math.round((performance.now()-tt)/1e3)} s after playable${rt?"":", no terrain drawn yet"}`)));
      (0, St.c)(wt, (async () => {
        await rt, await Jr
      }))
    }
    async function Hr(tt, rt, Bt) {
      const St = (0, kt.d)(Bt).then((() => !1));
      return await (0, kt.d)(rt), Promise.race([tt.then((() => !0)), St])
    }

    function vr() {
      requestAnimationFrame((() => {
        Ar++, vr()
      }))
    }

    function Ir() {
      var tt, rt, Bt;
      if (ur) return;
      (ur = !0, wt(`renderer caps ${null!==(tt=Tr.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(rt=Tr.fetch)&&void 0!==rt?rt:"(not noted)"}`), Tr.adrenoProbe) && wt(`adrenoProbe ${Tr.adrenoProbe} asked; in force (storage fetch only): ${null!==(Bt=Tr.probe)&&void 0!==Bt?Bt:"(not noted)"}`);
      const kt = Kt.K.context;
      if (kt) {
        for (const tt of function(tt) {
            var rt;
            const Bt = [],
              kt = tt.getExtension("WEBGL_debug_renderer_info"),
              St = kt ? tt.getParameter(kt.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Nt = kt ? tt.getParameter(kt.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Bt.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), Bt.push(`GL unmasked ${St} / ${Nt}`);
            const gt = [
              ["MAX_TEXTURE_SIZE", tt.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", tt.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", tt.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", tt.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", tt.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", tt.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", tt.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in tt && gt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Bt.push(`GL limits ${gt.map((rt=>{let[Bt,kt]=rt;return`${Bt} ${String(tt.getParameter(kt))}`})).join(", ")}`);
            const Lt = (rt, Bt) => {
              const kt = tt.getShaderPrecisionFormat(rt, tt.HIGH_FLOAT),
                St = tt.getShaderPrecisionFormat(rt, tt.HIGH_INT);
              return `${Bt} highp float ${kt?`${kt.rangeMin}/${kt.rangeMax}/${kt.precision}`:"?"} int ${St?`${St.rangeMin}/${St.rangeMax}/${St.precision}`:"?"}`
            };
            Bt.push(`GL precision ${Lt(tt.VERTEX_SHADER,"VS")}, ${Lt(tt.FRAGMENT_SHADER,"FS")}`);
            const Yt = tt.getContextAttributes();
            return Bt.push(`GL context ${JSON.stringify(Yt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColorSpace)}`:""}`), Bt.push(`GL extensions ${(null!==(rt=tt.getSupportedExtensions())&&void 0!==rt?rt:[]).join(" ")}`), Bt
          }(kt)) wt(tt);
        ! function() {
          if (!Kt.K.context) return;
          let tt = 0,
            rt = 0;
          for (const [Bt, kt] of Kt.O) !kt.gl.isContextLost() && kt.gl.isProgram(Bt) && (rt++, Lr(kt.gl, Bt, kt), null !== kt.terrain && tt++);
          wt(`programs: ${rt} live of ${Kt.O.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(Kt.K.shadowBytes/1048576)} MiB (${Kt.K.uncopied} over budget)`)
        }()
      }
    }

    function Gr(tt) {
      return Jr ??= async function(tt) {
        Ir(), "webgpu" === Cr ? (Rr(), "1" === Tr.slotCheck && wt("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Tr.slotCheck = "1", await
          function(tt) {
            if (null !== Qr) return Promise.resolve();
            const rt = [];
            return Qr = rt, new Promise((Bt => {
              setTimeout((() => {
                Qr = null, wt(`WebGPU draw ranges (${tt}): ${rt.length} terrain draws recorded in a second (first ${lt.c}; bundles replay without new ones)`);
                for (const tt of rt) wt(tt);
                Bt()
              }), 1e3)
            }))
          }(tt), await async function() {
            if (await (0, xr.h)(Tr, "slotCheck", ["1"], ar, sr), "1" === Tr.slotCheck) return void wt(`slot check: no answer in ${ar} ms (only the storage fetch has one; a later answer logs on its own)`);
            Rr()
          }()) : await zt(tt);
        wt(`check (${tt}) done: bloxdDebug.save() downloads it all`)
      }(tt).catch((rt => {
        wt(`check (${tt}) failed: ${String(rt)}`)
      })).finally((() => {
        Jr = null
      })), Jr
    }

    function Rr() {
      void 0 !== Tr.slotCheck && "1" !== Tr.slotCheck && (wt(Tr.slotCheck), delete Tr.slotCheck)
    }

    function Er() {
      const tt = tt => Ar ? (tt / Ar).toFixed(1) : "0",
        rt = function() {
          const tt = wr;
          return wr = {
            draws: 0,
            faces: 0
          }, tt
        }(),
        Bt = function() {
          const tt = Gt;
          return Gt = {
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
          }, tt
        }(),
        kt = function() {
          const tt = Rt;
          return Rt = {
            buffer: 0,
            texture: 0
          }, tt
        }();
      Rr(), ("webgpu" === Cr ? rt.draws : Bt.inst.draws + Bt.tex.draws) > 0 && qr();
      const St = "webgpu" === Cr ? [`terrain ${tt(rt.draws)} draws ${tt(rt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => Bt[tt].draws > 0)).map((rt => `${rt} ${tt(Bt[rt].draws)} draws ${tt(Bt[rt].faces)} faces a frame`));
      wt(`${Ar} frames: ${St.join(", ")||"no draws"}; uploaded ${Math.round(kt.buffer/1024)} KiB to buffers, ${Math.round(kt.texture/1024)} KiB to data textures`), Ar = 0
    }
  },
  7794: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Ut,
      E: () => Wt,
      G: () => gt,
      H: () => Mt,
      I: () => Xt,
      K: () => Qt,
      N: () => Ot,
      O: () => Kt,
      Q: () => Nt,
      T: () => ft,
      U: () => Zt,
      d: () => Yt,
      h: () => Dt,
      i: () => dt,
      j: () => kt,
      k: () => it,
      o: () => Lt,
      r: () => xt,
      v: () => nt,
      y: () => St
    });
    const kt = {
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
      St = "_vs2fs_location0";

    function Nt(tt) {
      return tt.replace(`\nvec3 ${St} = vec3(0);\n`, `\nout vec3 ${St};\n`)
    }
    const gt = 0,
      Lt = 4,
      Yt = 6,
      Dt = [0, 1, 2, 0, 2, 3],
      dt = 2048,
      xt = 4,
      nt = 256,
      Ut = 64,
      Mt = 268435456,
      it = 65536,
      Wt = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ft(tt) {
      return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
    }
    const Kt = [],
      Zt = new WeakMap,
      Xt = new WeakMap,
      Qt = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let wt = 1;
    const ht = new WeakMap;

    function Ot(tt) {
      if (null === tt) return 0;
      let rt = ht.get(tt);
      return void 0 === rt && (rt = wt++, ht.set(tt, rt)), rt
    }
  },
  7803: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      c: () => Nt,
      e: () => gt,
      f: () => Lt
    });
    var kt = Bt(7806);
    const St = 20,
      Nt = 24,
      gt = Reflect.apply;

    function Lt(tt, rt, Bt) {
      if (!tt) return;
      const St = tt[rt];
      if ("function" === typeof St) {
        const Nt = Bt(St);
        tt[rt] = Nt, (0, kt.k)(Nt, St)
      }
    }
  },
  7811: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(6096);

    function St(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
      if (null === tt) return "backend: none picked (no renderer build)";
      const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
        Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
        gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);