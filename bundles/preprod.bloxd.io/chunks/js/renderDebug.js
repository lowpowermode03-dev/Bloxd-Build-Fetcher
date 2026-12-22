export const id = 65;
export const ids = [65];
export const modules = {
  7564: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk
    });
    var Qk = Gk(19),
      hk = Gk(27),
      ck = Gk(1542),
      xk = Gk(1612);
    const Hk = 3e4,
      Jk = 1e3;

    function dk() {
      return "visible" === document.visibilityState && "inGame" === Qk.b.get("gameState") && (0, ck.F)()
    }

    function Zk(kk, mk) {
      (0, xk.v)() || function(kk, mk, Gk) {
        let Qk = 0;
        const hk = setInterval((() => {
          mk() && (Qk += Jk, Qk >= kk && (clearInterval(hk), Gk()))
        }), Jk)
      }(Hk, dk, (() => {
        mk().then((() => {
          kk(`saved for the player after ${Hk/1e3} s of play`), (0, xk.K)(), hk.l.Ij("chat", {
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
  7562: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      installRenderDebug: () => Vm,
      renderDebugPlayable: () => Am,
      startRenderDebug: () => zm,
      waitForDraw: () => ym
    });
    var Qk = Gk(2449),
      hk = Gk(7564),
      ck = Gk(1612);
    const xk = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Hk(kk) {
      return 7 & kk
    }

    function Jk(kk) {
      return kk >>> 11 & 1
    }

    function dk(kk) {
      return [1 + (kk >>> 18 & 63), 1 + (kk >>> 24 & 63)]
    }
    const Zk = 9 / 16,
      jk = 7 / 16,
      Mk = 9 / 16;

    function nk(kk, mk) {
      const [Gk, , Qk] = kk, hk = Hk(Qk), ck = function(kk, mk, Gk) {
        return mk + (1 === (22 >>> kk & 1) ? 4 - Gk : Gk) & 3
      }(hk, Jk(Qk), mk), xk = hk >>> 1, [nk, ek] = dk(Gk), Xk = 1 === ck || 2 === ck ? nk : 0, Uk = ck >= 2 ? ek : 0, gk = [63 & Gk, Gk >>> 6 & 63, Gk >>> 12 & 63], lk = [...gk];
      return lk[2 === xk ? 0 : 2] += Xk, lk[1 === xk ? 0 : 1] += Uk, lk[1] += function(kk, mk, Gk) {
          if (kk >>> 21 & 1) return 0;
          const Qk = mk >>> 1 !== 1;
          return (Qk ? Gk >= 2 : 2 === mk) ? -(kk >>> 12 & 15) / 16 : Qk ? (kk >>> 24 & 15) / 16 : 0
        }(Qk, hk, ck),
        function(kk, mk, Gk, Qk) {
          if (0 === (kk >>> 21 & 1)) return;
          const hk = kk >>> 25 & 15;
          if (0 !== hk) {
            const ck = 3 === (kk >>> 22 & 3),
              xk = ck ? (3 + 2 * (3 & hk)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & hk],
              Hk = ck ? (5 + 2 * (hk >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][hk >>> 2],
              Jk = (kk >>> 22 & 1 ? mk >>> 1 === 2 : 1 === (kk >>> 24 & 1)) ? 0 : 2;
            Qk[Jk] = Gk[Jk] + (Qk[Jk] > Gk[Jk] ? Hk : xk)
          }
          if (kk >>> 22 & 1) Qk[mk >>> 1] += 0 === (1 & mk) ? Zk : -Zk;
          else if (kk >>> 23 & 1) {
            const mk = kk >>> 24 & 1 ? 2 : 0;
            Qk[mk] = Gk[mk] + (Qk[mk] > Gk[mk] ? Mk : jk)
          }
        }(Qk, hk, gk, lk), lk
    }

    function ek(kk) {
      const mk = Math.max(...dk(kk[0]));
      return 1 === mk ? "1" : mk <= 4 ? "2-4" : mk <= 16 ? "5-16" : "17-64"
    }
    const Xk = 16;

    function Uk(kk) {
      let mk = 2166136261;
      for (let Gk = 0; Gk < kk.length; Gk++) mk = Math.imul(mk ^ kk[Gk], 16777619);
      return mk >>> 0
    }

    function gk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Qk = Math.max(0, mk - Gk),
        hk = Math.min(kk.length, mk + Gk),
        ck = [];
      for (let xk = Qk; xk < hk; xk++) {
        const Gk = kk[xk].toString(16).padStart(2, "0");
        ck.push(xk === mk ? `[${Gk}]` : Gk)
      }
      return ck.join(" ")
    }
    var lk = Gk(7568);
    class pk {
      constructor(kk, mk) {
        this.print = kk, this.now = mk, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Sj = [], this.dropped = 0
      }
      line(kk) {
        const mk = this.now();
        if (mk - this.second >= 1e3 && (this.second = mk, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(kk);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${kk} (the last line here: the rest go to bloxdDebug.save())` : kk)
      }
      keep(kk) {
        this.sections++, this.store(kk)
      }
      store(kk) {
        this.Sj.push(`${new Date(Date.now()).toISOString()} ${kk}`), this.Sj.length > 2e4 && (this.Sj.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Sj].join("\n")
      }
    }
    let qk = null;

    function Ck() {
      if (null === qk) {
        const kk = new pk((kk => {
          (0, ck.m)("render", kk)
        }), (() => performance.now()));
        (0, ck.j)("render", (() => kk.dump())), qk = kk
      }
      return qk
    }

    function Rk(kk) {
      Ck().line(kk)
    }

    function Pk(kk) {
      Ck().keep(kk)
    }

    function Lk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return kk.length <= mk ? kk : `${kk.slice(0,mk)}... (${kk.length-mk} more characters)`
    }

    function ik(kk, mk, Gk, Qk, hk, ck) {
      const xk = lk.z.pendingCheck;
      if (null === xk) return;
      const Hk = "undefined" !== typeof WebGL2RenderingContext && kk instanceof WebGL2RenderingContext,
        Jk = {
          gl: kk,
          program: Gk,
          call: Qk,
          RM: hk,
          instances: ck,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (xk.draws.push(Jk), Hk) try {
        const Qk = function(kk) {
          const mk = [],
            Gk = new Map,
            Qk = Math.min(16, kk.getParameter(lk.h.MAX_VERTEX_ATTRIBS));
          for (let hk = 0; hk < Qk; hk++) {
            if (!kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Qk = kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              ck = kk.getVertexAttribOffset(hk, lk.h.VERTEX_ATTRIB_ARRAY_POINTER),
              xk = kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              Hk = kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_SIZE),
              Jk = kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_TYPE),
              dk = "VERTEX_ATTRIB_ARRAY_INTEGER" in kk && kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              Zk = "VERTEX_ATTRIB_ARRAY_DIVISOR" in kk ? kk.getVertexAttrib(hk, lk.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Gk.set(hk, {
              buffer: Qk,
              offset: ck,
              stride: xk
            }), mk.push(`@${hk} buf#${(0,lk.D)(Qk)} +${ck} stride ${xk} ${Hk}x0x${Jk.toString(16)}${dk?" int":""} div ${Zk}`)
          }
          return {
            lines: mk,
            byLocation: Gk
          }
        }(kk);
        if (Jk.attributes = Qk.lines, "inst" === Gk.terrain) {
          const {
            group: hk,
            chunk: Hk
          } = function(kk, mk, Gk) {
            const Qk = mk.get(lk.c),
              hk = kk.getVertexAttrib(lk.c, lk.h.CURRENT_VERTEX_ATTRIB),
              ck = Qk ? `+${Qk.offset}` : hk ? Array.from(hk).slice(0, 3).join(",") : "?";
            let xk = Gk.groups.get(ck);
            return void 0 === xk && (xk = Gk.groups.size, Gk.groups.set(ck, xk)), {
              group: xk,
              chunk: ck
            }
          }(kk, Qk.byLocation, xk);
          Jk.group = hk, Jk.chunk = Hk;
          for (const kk of [lk.w, lk.j]) {
            var dk;
            const mk = null === (dk = Qk.byLocation.get(kk)) || void 0 === dk ? void 0 : dk.buffer;
            mk && Jk.pages.push({
              kind: "buf",
              buffer: mk
            })
          }! function(kk, mk, Gk, Qk, hk, ck, xk) {
            const Hk = Qk.get(lk.w),
              Jk = xk.parts.get(ck);
            if (void 0 === Jk && xk.parts.size >= lk.m) return;
            const dk = Math.min(hk, lk.s, lk.p - (null !== Jk && void 0 !== Jk ? Jk : 0));
            if (null === Hk || void 0 === Hk || !Hk.buffer || dk <= 0) return;
            const Zk = Ik(kk, mk, Gk);
            if (!Zk) return;
            const jk = Hk.stride || 12,
              Mk = Dk(kk, Hk.buffer, Hk.offset, (dk - 1) * jk + 12),
              nk = new DataView(Mk.buffer),
              ek = function(kk, mk) {
                const Gk = function(kk) {
                    const mk = Ek.get(kk);
                    if (void 0 !== mk && (null === mk || kk.isProgram(mk))) return mk;
                    lk.z.inProbe = !0;
                    let Gk = null;
                    try {
                      Gk = Tk(kk, ak, wk, "fed", "the record feed")
                    } finally {
                      lk.z.inProbe = !1
                    }
                    return Ek.set(kk, Gk), Gk
                  }(kk),
                  Qk = Gk ? uk(kk, Gk, mk, (() => {
                    kk.drawArraysInstanced(lk.h.POINTS, 0, 1, mk)
                  }), "decode probe input (the record feed)") : null;
                return Qk ? new Uint32Array(Qk.buffer) : null
              }(kk, dk);
            ek || xk.fed.failed++;
            const Xk = uk(kk, Zk, 4 * dk, (() => {
              kk.drawArraysInstanced(lk.h.POINTS, 0, 4, dk)
            }));
            if (!Xk) return;
            xk.parts.set(ck, (null !== Jk && void 0 !== Jk ? Jk : 0) + dk);
            for (let Uk = 0; Uk < dk; Uk++) {
              const kk = Uk * jk,
                mk = [nk.getUint32(kk, !0), nk.getUint32(kk + 4, !0), nk.getUint32(kk + 8, !0)],
                Gk = ek ? [ek[3 * Uk], ek[3 * Uk + 1], ek[3 * Uk + 2]] : mk;
              ek && (xk.fed.records++, Gk.some(((kk, Gk) => kk !== mk[Gk])) && (xk.fed.differing++, xk.fed.first.length < 8 && xk.fed.first.push(`part ${ck} instance ${Uk}: fed ${Gk.map(tk).join(" ")} buffer ${mk.map(tk).join(" ")}`)));
              for (let Qk = 0; Qk < 4; Qk++) {
                const kk = 3 * (4 * Uk + Qk);
                xk.vertices.push({
                  record: Gk,
                  slot: Qk,
                  group: ck,
                  gpu: [Xk[kk], Xk[kk + 1], Xk[kk + 2]]
                })
              }
            }
          }(kk, mk, Gk, Qk.byLocation, ck, hk, xk)
        } else {
          const Qk = Yk(kk, mk, 16),
            ck = Yk(kk, mk, 8);
          for (const kk of [Qk, ck]) kk && Jk.pages.push({
            kind: "tex",
            texture: kk
          });
          Qk && function(kk, mk, Gk, Qk, hk, ck) {
            if (ck.parts.size >= lk.m) return;
            const xk = Ik(kk, mk, Gk);
            if (!xk) return;
            let Hk = 6 * lk.p;
            const Jk = [];
            for (const [nk, ek] of hk) {
              const kk = Math.min(ek, Hk, Math.max(6, 6 * Math.floor(lk.p / hk.length)));
              kk > 0 && (Jk.push([nk, kk]), Hk -= kk)
            }
            const dk = Jk.reduce(((kk, mk) => {
                let [, Gk] = mk;
                return kk + Gk
              }), 0),
              Zk = uk(kk, xk, dk, (() => {
                for (const [mk, Gk] of Jk) kk.drawArrays(lk.h.POINTS, mk, Gk)
              }));
            if (!Zk) return;
            let jk = 0;
            for (const [nk, ek] of Jk) {
              const mk = Math.floor(nk / 6),
                Gk = Math.floor((nk + ek - 1) / 6) - mk + 1,
                hk = Ok(kk, Qk, lk.f, mk, Gk);
              for (let kk = nk; kk < nk + ek; kk++, jk++) {
                var Mk;
                const Gk = 4 * (Math.floor(kk / 6) - mk),
                  Qk = [hk[Gk], hk[Gk + 1], hk[Gk + 2]];
                ck.parts.set(hk[Gk + 3], (null !== (Mk = ck.parts.get(hk[Gk + 3])) && void 0 !== Mk ? Mk : 0) + (kk % 6 === 0 ? 1 : 0)), ck.vertices.push({
                  record: Qk,
                  slot: lk.e[kk % 6],
                  group: hk[Gk + 3],
                  gpu: [Zk[3 * jk], Zk[3 * jk + 1], Zk[3 * jk + 2]]
                })
              }
            }
          }(kk, mk, Gk, Qk, hk, xk)
        }
      } catch (Zk) {
        Rk(`decode probe failed on program ${(0,lk.K)(Gk)}: ${String(Zk)}`)
      }
    }

    function Ik(kk, mk, Gk) {
      if (void 0 !== Gk.probe) return Gk.probe && vk(kk, mk, Gk.probe), Gk.probe;
      Gk.probe = null, lk.z.inProbe = !0;
      try {
        Gk.probe = function(kk, mk) {
          return Tk(kk, (0, lk.G)(mk.vertex), mk.fragment, lk.q, `program ${(0,lk.K)(mk)}'s twin`)
        }(kk, Gk)
      } finally {
        lk.z.inProbe = !1
      }
      return Gk.probe && vk(kk, mk, Gk.probe), Gk.probe
    }

    function Tk(kk, mk, Gk, Qk, hk) {
      const ck = [kk.createShader(lk.h.VERTEX_SHADER), kk.createShader(lk.h.FRAGMENT_SHADER)],
        xk = kk.createProgram();
      if (!xk || !ck[0] || !ck[1]) return null;
      kk.shaderSource(ck[0], mk), kk.shaderSource(ck[1], Gk);
      for (const Jk of ck) kk.compileShader(Jk), kk.attachShader(xk, Jk);
      kk.transformFeedbackVaryings(xk, [Qk], lk.h.INTERLEAVED_ATTRIBS), kk.linkProgram(xk);
      for (const Jk of ck) kk.deleteShader(Jk);
      var Hk;
      return kk.getProgramParameter(xk, lk.h.LINK_STATUS) ? xk : (Rk(`decode probe: ${hk} failed to link: ${Lk(null!==(Hk=kk.getProgramInfoLog(xk))&&void 0!==Hk?Hk:"",300)}`), kk.deleteProgram(xk), null)
    }

    function vk(kk, mk, Gk) {
      const Qk = kk.getProgramParameter(mk, lk.h.ACTIVE_UNIFORM_BLOCKS);
      for (let Hk = 0; Hk < Qk; Hk++) {
        const Qk = kk.getActiveUniformBlockName(mk, Hk),
          hk = null === Qk ? lk.h.INVALID_INDEX : kk.getUniformBlockIndex(Gk, Qk);
        hk !== lk.h.INVALID_INDEX && kk.uniformBlockBinding(Gk, hk, kk.getActiveUniformBlockParameter(mk, Hk, lk.h.UNIFORM_BLOCK_BINDING))
      }
      const hk = kk.getParameter(lk.h.CURRENT_PROGRAM);
      kk.useProgram(Gk);
      const ck = kk.getProgramParameter(mk, lk.h.ACTIVE_UNIFORMS),
        xk = kk.getActiveUniforms(mk, [...Array(ck).keys()], lk.h.UNIFORM_BLOCK_INDEX);
      for (let Hk = 0; Hk < ck; Hk++) {
        const Qk = kk.getActiveUniform(mk, Hk);
        if (!Qk || -1 !== xk[Hk]) continue;
        const hk = Qk.name.replace(/\[0\]$/, "");
        for (let ck = 0; ck < Qk.size; ck++) {
          const xk = Qk.size > 1 ? `${hk}[${ck}]` : Qk.name,
            Hk = kk.getUniformLocation(mk, xk),
            Jk = kk.getUniformLocation(Gk, xk);
          Hk && Jk && Sk(kk, Jk, Qk.type, kk.getUniform(mk, Hk))
        }
      }
      kk.useProgram(hk)
    }

    function Sk(kk, mk, Gk, Qk) {
      const hk = ArrayBuffer.isView(Qk) ? Array.from(Qk) : [Number(Qk)];
      switch (Gk) {
        case lk.h.FLOAT:
          return void kk.uniform1f(mk, hk[0]);
        case lk.h.FLOAT_VEC2:
          return void kk.uniform2fv(mk, hk);
        case lk.h.FLOAT_VEC3:
          return void kk.uniform3fv(mk, hk);
        case lk.h.FLOAT_VEC4:
          return void kk.uniform4fv(mk, hk);
        case lk.h.FLOAT_MAT3:
          return void kk.uniformMatrix3fv(mk, !1, hk);
        case lk.h.FLOAT_MAT4:
          return void kk.uniformMatrix4fv(mk, !1, hk);
        case lk.h.UNSIGNED_INT:
          return void kk.uniform1ui(mk, hk[0]);
        case lk.h.UNSIGNED_INT_VEC2:
          return void kk.uniform2uiv(mk, hk);
        case lk.h.UNSIGNED_INT_VEC3:
          return void kk.uniform3uiv(mk, hk);
        case lk.h.UNSIGNED_INT_VEC4:
          return void kk.uniform4uiv(mk, hk);
        case lk.h.INT_VEC2:
          return void kk.uniform2iv(mk, hk);
        case lk.h.INT_VEC3:
          return void kk.uniform3iv(mk, hk);
        case lk.h.INT_VEC4:
          return void kk.uniform4iv(mk, hk);
        default:
          kk.uniform1i(mk, hk[0])
      }
    }

    function uk(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const ck = kk.getParameter(lk.h.CURRENT_PROGRAM),
        xk = kk.getParameter(lk.h.TRANSFORM_FEEDBACK_BINDING),
        Hk = kk.getParameter(lk.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Jk = kk.getParameter(lk.h.COPY_READ_BUFFER_BINDING),
        dk = kk.isEnabled(lk.h.RASTERIZER_DISCARD),
        Zk = kk.createTransformFeedback(),
        jk = kk.createBuffer();
      lk.z.inProbe = !0;
      try {
        const ck = kk.getError();
        ck !== lk.h.NO_ERROR && Rk(`GL error 0x${ck.toString(16)} pending before the decode probe (the renderer's)`), kk.useProgram(mk), kk.bindTransformFeedback(lk.h.TRANSFORM_FEEDBACK, Zk), kk.bindBuffer(lk.h.TRANSFORM_FEEDBACK_BUFFER, jk), kk.bufferData(lk.h.TRANSFORM_FEEDBACK_BUFFER, 12 * Gk, lk.h.STREAM_READ), kk.bindBufferBase(lk.h.TRANSFORM_FEEDBACK_BUFFER, 0, jk), kk.enable(lk.h.RASTERIZER_DISCARD), kk.beginTransformFeedback(lk.h.POINTS), Qk(), kk.endTransformFeedback(), kk.bindBufferBase(lk.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const xk = kk.getError();
        if (xk !== lk.h.NO_ERROR) return Rk(`${hk}: GL error 0x${xk.toString(16)} on the feedback draw`), null;
        const Hk = new Float32Array(3 * Gk);
        return kk.bindBuffer(lk.h.COPY_READ_BUFFER, jk), kk.getBufferSubData(lk.h.COPY_READ_BUFFER, 0, Hk), Hk
      } finally {
        dk || kk.disable(lk.h.RASTERIZER_DISCARD), kk.bindTransformFeedback(lk.h.TRANSFORM_FEEDBACK, xk), kk.bindBuffer(lk.h.TRANSFORM_FEEDBACK_BUFFER, Hk), kk.bindBuffer(lk.h.COPY_READ_BUFFER, Jk), kk.deleteTransformFeedback(Zk), kk.deleteBuffer(jk), kk.useProgram(ck), lk.z.inProbe = !1
      }
    }

    function Dk(kk, mk, Gk, Qk) {
      const hk = kk.getParameter(lk.h.COPY_READ_BUFFER_BINDING),
        ck = new Uint8Array(Qk);
      return kk.bindBuffer(lk.h.COPY_READ_BUFFER, mk), kk.getBufferSubData(lk.h.COPY_READ_BUFFER, Gk, ck), kk.bindBuffer(lk.h.COPY_READ_BUFFER, hk), ck
    }
    const ak = `#version 300 es\nlayout(location = ${lk.w}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      wk = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Ek = new WeakMap;

    function Yk(kk, mk, Gk) {
      const Qk = kk.getProgramParameter(mk, lk.h.ACTIVE_UNIFORMS),
        hk = kk.getParameter(lk.h.ACTIVE_TEXTURE);
      try {
        for (let hk = 0; hk < Qk; hk++) {
          const Qk = kk.getActiveUniform(mk, hk);
          if ((null === Qk || void 0 === Qk ? void 0 : Qk.type) !== lk.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const ck = kk.getUniformLocation(mk, Qk.name),
            xk = ck ? kk.getUniform(mk, ck) : -1;
          if (xk < 0) continue;
          kk.activeTexture(lk.h.TEXTURE0 + xk);
          const Hk = kk.getParameter(lk.h.TEXTURE_BINDING_2D);
          if (Hk && lk.y.get(Hk) === Gk) return Hk
        }
        return null
      } finally {
        kk.activeTexture(hk)
      }
    }

    function Ok(kk, mk, Gk, Qk, hk) {
      const ck = new Uint32Array(4 * hk),
        xk = kk.getParameter(lk.h.READ_FRAMEBUFFER_BINDING),
        Hk = kk.createFramebuffer();
      kk.bindFramebuffer(lk.h.READ_FRAMEBUFFER, Hk), kk.framebufferTexture2D(lk.h.READ_FRAMEBUFFER, lk.h.COLOR_ATTACHMENT0, lk.h.TEXTURE_2D, mk, 0);
      try {
        let mk = 0;
        for (; mk < hk;) {
          const xk = Qk + mk,
            Hk = xk % Gk,
            Jk = Math.min(hk - mk, Gk - Hk);
          kk.readPixels(Hk, Math.floor(xk / Gk), Jk, 1, lk.h.RGBA_INTEGER, lk.h.UNSIGNED_INT, ck.subarray(4 * mk, 4 * (mk + Jk))), mk += Jk
        }
      } finally {
        kk.bindFramebuffer(lk.h.READ_FRAMEBUFFER, xk), kk.deleteFramebuffer(Hk)
      }
      return ck
    }

    function Kk(kk, mk, Gk) {
      let Qk = 0,
        hk = 0;
      for (let Jk = 0; Jk < mk.bytes.length; Jk += lk.i) {
        Qk++;
        const kk = Math.min(Jk + lk.i, mk.bytes.length);
        Uk(mk.bytes.subarray(Jk, kk)) !== Uk(Gk.subarray(Jk, kk)) && hk++
      }
      const ck = `${kk} ${mk.bytes.length} B cpu ${Uk(mk.bytes).toString(16)} gpu ${Uk(Gk).toString(16)}, ${hk}/${Qk} blocks differ${mk.missed?`, ${mk.missed} GPU-side writes uncopied`:""}`;
      if (0 === hk) return ck;
      const {
        count: xk,
        offsets: Hk
      } = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Qk = Math.min(kk.length, mk.length);
        let hk = Math.abs(kk.length - mk.length);
        const ck = [];
        for (let xk = 0; xk < Qk; xk++) kk[xk] !== mk[xk] && (hk++, ck.length < Gk && ck.push(xk));
        return {
          count: hk,
          offsets: ck
        }
      }(mk.bytes, Gk);
      return Pk([`${ck}: ${xk} bytes differ`, ...Hk.map((kk => `  +${kk}: cpu ${gk(mk.bytes,kk)} | gpu ${gk(Gk,kk)}`))].join("\n")), `${ck}: ${xk} bytes differ, first at ${Hk.join(", ")} (context in the saved file)`
    }

    function bk(kk) {
      if (0 === kk.vertices.length) return void Rk(`decode probe (${kk.reason}): no terrain draw probed (${kk.draws.length} seen)`);
      const mk = function(kk) {
          const mk = new Map;
          for (const Qk of kk) {
            const kk = mk.get(Qk.group);
            kk ? kk.push(Qk) : mk.set(Qk.group, [Qk])
          }
          const Gk = {
            vertices: kk.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Qk, hk] of mk) {
            const kk = new Map,
              mk = hk.map((mk => {
                const Gk = nk(mk.record, mk.slot),
                  Qk = [mk.gpu[0] - Gk[0], mk.gpu[1] - Gk[1], mk.gpu[2] - Gk[2]],
                  hk = Qk.map((kk => Math.round(64 * kk))).join(","),
                  ck = kk.get(hk);
                return ck ? ck.count++ : kk.set(hk, {
                  count: 1,
                  offset: Qk
                }), Gk
              }));
            let ck = [0, 0, 0],
              xk = 0;
            for (const Gk of kk.values()) Gk.count > xk && (xk = Gk.count, ck = Gk.offset);
            Gk.translations.set(Qk, ck), hk.forEach(((kk, Qk) => {
              var hk;
              const xk = [mk[Qk][0] + ck[0], mk[Qk][1] + ck[1], mk[Qk][2] + ck[2]];
              if (xk.every(((mk, Gk) => {
                  return Qk = kk.gpu[Gk], hk = mk, Math.abs(Qk - hk) <= Math.max(.001, 1e-6 * Math.abs(hk));
                  var Qk, hk
                }))) return;
              Gk.mismatches++, Gk.byDirection[Hk(kk.record[2])]++, Gk.byDiagonal[Jk(kk.record[2])]++;
              const dk = ek(kk.record);
              Gk.byBand[dk] = (null !== (hk = Gk.byBand[dk]) && void 0 !== hk ? hk : 0) + 1, Gk.first.length < Xk && Gk.first.push({
                ...kk,
                expected: xk
              })
            }))
          }
          return Gk
        }(kk.vertices),
        Gk = mk.byDirection.map(((kk, mk) => kk ? `${xk[mk]} ${kk}` : "")).filter(Boolean).join(" "),
        Qk = Object.entries(mk.byBand).map((kk => {
          let [mk, Gk] = kk;
          return `${mk}: ${Gk}`
        })).join(" ");
      if (Rk(`decode probe (${kk.reason}): ${mk.mismatches}/${mk.vertices} vertices differ from the CPU decode over ${kk.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (mk.mismatches ? ` by direction [${Gk}] diagonal [0: ${mk.byDiagonal[0]} 1: ${mk.byDiagonal[1]}] extent [${Qk}]` : "")), kk.fed.records > 0 || kk.fed.failed > 0) {
        Rk(`decode probe input: ${kk.fed.differing}/${kk.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (kk.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (kk.fed.failed ? `; the feed failed on ${kk.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const mk of kk.fed.first) Rk(`  ${mk}`)
      }
      for (const hk of mk.first) {
        const [kk, mk, Gk] = hk.record;
        Rk(`  mismatch part ${hk.group} r0 ${kk.toString(16)} r1 ${mk.toString(16)} r2 ${Gk.toString(16)} slot ${hk.slot} (${xk[Hk(Gk)]}): expected ${hk.expected.map(Bk).join(",")} gpu ${hk.gpu.map(Bk).join(",")}`)
      }
      Pk(`decode probe translations: ${[...mk.translations].map((kk=>{let[mk,Gk]=kk;return`${mk}: ${Gk.map(Bk).join(",")}`})).join("; ")}`)
    }

    function tk(kk) {
      return kk.toString(16)
    }

    function Bk(kk) {
      return Number.isInteger(kk) ? String(kk) : kk.toFixed(3)
    }

    function Nk(kk) {
      return null !== lk.z.pendingCheck ? Promise.resolve() : new Promise((mk => {
        let Gk = !1;
        const Qk = {
          reason: kk,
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
        lk.z.pendingCheck = Qk;
        const hk = () => {
            lk.z.pendingCheck = null;
            try {
              ! function(kk) {
                Rk(`draw ranges (${kk.reason}): ${kk.terrainDraws} terrain draws in the frame, the first ${kk.draws.length} here`);
                for (const mk of kk.draws) {
                  const kk = mk.RM.slice(0, 8).map((kk => {
                      let [mk, Gk] = kk;
                      return `${mk}+${Gk}`
                    })).join(" "),
                    Gk = mk.RM.length > 8 ? ` (+${mk.RM.length-8} ranges)` : "";
                  Rk(`  ${(0,lk.K)(mk.program)} ${mk.program.terrain} ${mk.call} ${kk}${Gk} x${mk.instances}${mk.group>=0?` part ${mk.group} chunk ${mk.chunk}`:""} | ${mk.attributes.join(" | ")}`)
                }
              }(Qk), bk(Qk);
              Qk.draws.some((kk => "undefined" !== typeof WebGL2RenderingContext && kk.gl instanceof WebGL2RenderingContext)) || 0 === Qk.draws.length ? function(kk) {
                const mk = [],
                  Gk = new Map;
                for (const Qk of kk)
                  if ("undefined" !== typeof WebGL2RenderingContext && Qk.gl instanceof WebGL2RenderingContext)
                    for (const kk of Qk.pages) Gk.set("buf" === kk.kind ? kk.buffer : kk.texture, {
                      page: kk,
                      gl: Qk.gl
                    });
                for (const [Qk, {
                    page: hk,
                    gl: ck
                  }] of Gk) {
                  const kk = lk.O.get(Qk);
                  if (!kk) {
                    mk.push(`${hk.kind}#${(0,lk.D)(Qk)}: no CPU copy (${lk.z.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === hk.kind) {
                    mk.push(Kk(`buf#${kk.id}`, kk, Dk(ck, hk.buffer, 0, kk.bytes.length)));
                    continue
                  }
                  const Gk = Ok(ck, hk.texture, kk.width, 0, kk.width * kk.height),
                    xk = 16 === kk.texelBytes ? new Uint8Array(Gk.buffer) : new Uint8Array(new Uint16Array(Gk).buffer);
                  mk.push(Kk(`tex#${kk.id} (${16===kk.texelBytes?"records":"light"})`, kk, xk))
                }
                for (const Qk of mk) Rk(`page readback ${Qk}`)
              }(Qk.draws) : Rk("page readback: none on WebGL1 (no buffer readback)")
            } catch (kk) {
              Rk(`check failed: ${String(kk)}`)
            }
            mk()
          },
          ck = () => {
            if (Qk.draws.length > 0 && !Gk) return Gk = !0, void setTimeout(hk, 0);
            Gk || requestAnimationFrame(ck)
          };
        requestAnimationFrame(ck), setTimeout((() => {
          Gk || (Gk = !0, hk())
        }), 5e3)
      }))
    }
    var Wk = Gk(7571);
    let Vk = !1;
    const zk = new WeakMap,
      Ak = new WeakMap,
      yk = new WeakMap,
      Fk = {
        gl: 0,
        lost: 0
      };
    let fk = {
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
      rk = {
        buffer: 0,
        texture: 0
      },
      sk = 0;

    function km(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return new Uint8Array(kk, mk, Gk || void 0);
      if (!ArrayBuffer.isView(kk)) return null;
      const Qk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        hk = kk.byteOffset + mk * Qk,
        ck = Gk ? Gk * Qk : kk.byteLength - mk * Qk;
      return new Uint8Array(kk.buffer, hk, Math.max(0, ck))
    }

    function mm(kk, mk) {
      const Gk = function(kk) {
        switch (kk) {
          case lk.h.ARRAY_BUFFER:
            return lk.h.ARRAY_BUFFER_BINDING;
          case lk.h.ELEMENT_ARRAY_BUFFER:
            return lk.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case lk.h.COPY_READ_BUFFER:
            return lk.h.COPY_READ_BUFFER_BINDING;
          case lk.h.COPY_WRITE_BUFFER:
            return lk.h.COPY_WRITE_BUFFER_BINDING;
          case lk.h.UNIFORM_BUFFER:
            return lk.h.UNIFORM_BUFFER_BINDING;
          case lk.h.PIXEL_UNPACK_BUFFER:
            return lk.h.PIXEL_UNPACK_BUFFER_BINDING;
          case lk.h.TRANSFORM_FEEDBACK_BUFFER:
            return lk.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(mk);
      return Gk ? kk.getParameter(Gk) : null
    }

    function Gm(kk) {
      const mk = lk.O.get(kk);
      mk && (lk.z.shadowBytes -= mk.bytes.length, lk.O.delete(kk))
    }

    function Qm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Gm(kk), lk.z.shadowBytes + mk > lk.x ? lk.z.uncopied++ : (lk.z.shadowBytes += mk, lk.O.set(kk, {
        id: (0, lk.D)(kk),
        bytes: new Uint8Array(mk),
        width: Gk,
        height: Qk,
        texelBytes: hk,
        missed: 0
      }))
    }

    function hm(kk, mk) {
      for (const Gk of ["deleteBuffer", "deleteTexture"])(0, Wk.h)(kk, Gk, (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return Gk[0] && Gm(Gk[0]), (0, Wk.f)(kk, this, Gk)
      }));
      (0, Wk.h)(kk, "shaderSource", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return Gk[0] && "string" === typeof Gk[1] && zk.set(Gk[0], Gk[1]), (0, Wk.f)(kk, this, Gk)
      })), (0, Wk.h)(kk, "attachShader", (kk => function() {
        for (var mk, Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
        const ck = Qk[0],
          xk = null !== (mk = Ak.get(ck)) && void 0 !== mk ? mk : [];
        return xk.push(Qk[1]), Ak.set(ck, xk), (0, Wk.f)(kk, this, Qk)
      })), (0, Wk.h)(kk, "linkProgram", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        return lk.z.inProbe || function(kk, mk) {
          var Gk, Qk, hk;
          "undefined" !== typeof HTMLCanvasElement && kk.canvas instanceof HTMLCanvasElement && function(kk) {
            if (Zm.has(kk)) return;
            Zm.add(kk);
            for (const mk of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) kk.addEventListener(mk, (kk => {
              Fk.lost < Wk.b && (Fk.lost++, Rk(`${mk}${"statusMessage"in kk?`: ${String(kk.statusMessage)}`:""}`))
            }))
          }(kk.canvas);
          lk.z.context ??= kk;
          const ck = null !== (Gk = Ak.get(mk)) && void 0 !== Gk ? Gk : [];
          let xk = "",
            Hk = "";
          for (const Zk of ck) {
            var Jk;
            const kk = null !== (Jk = zk.get(Zk)) && void 0 !== Jk ? Jk : "";
            /\bgl_Position\b/.test(kk) ? xk = kk : Hk = kk
          }
          const dk = {
            id: (0, lk.D)(mk),
            name: null !== (Qk = null === (hk = lk.u.exec(xk)) || void 0 === hk ? void 0 : hk[1]) && void 0 !== Qk ? Qk : null,
            gl: kk,
            vertex: xk,
            fragment: Hk,
            terrain: xm(xk),
            checked: !1,
            firstDraw: !1
          };
          if (yk.set(mk, dk), lk.E.push([mk, dk]), null !== dk.terrain) {
            const mk = ck.map((mk => {
              var Gk;
              return null !== (Gk = kk.getShaderInfoLog(mk)) && void 0 !== Gk ? Gk : ""
            })).filter((kk => "" !== kk.trim()));
            mk.length > 0 && Pk(`program ${(0,lk.K)(dk)} (${dk.terrain}) shader logs:\n${Lk(mk.join("\n"))}`)
          }
        }(this, Gk[0]), hk
      })), (0, Wk.h)(kk, "bufferData", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        if (!lk.z.inProbe) {
          const kk = mm(this, Gk[0]);
          if (kk) {
            var ck, xk, Hk;
            const mk = "number" === typeof Gk[1] ? null : km(Gk[1], null !== (ck = Gk[3]) && void 0 !== ck ? ck : 0, null !== (xk = Gk[4]) && void 0 !== xk ? xk : 0);
            var Jk;
            if (Qm(kk, "number" === typeof Gk[1] ? Gk[1] : null !== (Hk = null === mk || void 0 === mk ? void 0 : mk.length) && void 0 !== Hk ? Hk : 0), mk) null === (Jk = lk.O.get(kk)) || void 0 === Jk || Jk.bytes.set(mk)
          }
        }
        return hk
      })), (0, Wk.h)(kk, "bufferSubData", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        if (!lk.z.inProbe) {
          var ck, xk;
          const kk = mm(this, Gk[0]),
            mk = kk ? lk.O.get(kk) : void 0,
            Qk = km(Gk[2], null !== (ck = Gk[3]) && void 0 !== ck ? ck : 0, null !== (xk = Gk[4]) && void 0 !== xk ? xk : 0);
          if (mk && Qk) {
            const kk = Gk[1];
            mk.bytes.set(Qk.subarray(0, Math.max(0, mk.bytes.length - kk)), kk), cm("buffer", mk, kk, Qk.length)
          }
        }
        return hk
      })), mk && ((0, Wk.h)(kk, "copyBufferSubData", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        if (!lk.z.inProbe) {
          const [kk, mk, Qk, hk, ck] = Gk, xk = mm(this, kk), Hk = mm(this, mk), Jk = xk ? lk.O.get(xk) : void 0, dk = Hk ? lk.O.get(Hk) : void 0;
          dk && (Jk ? dk.bytes.set(Jk.bytes.slice(Qk, Qk + ck), hk) : dk.missed++)
        }
        return hk
      })), (0, Wk.h)(kk, "texStorage2D", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk),
          [, , ck, xk, Hk] = Gk;
        if (!lk.z.inProbe && (ck === lk.h.RGBA32UI || ck === lk.h.RGBA16UI)) {
          const kk = this.getParameter(lk.h.TEXTURE_BINDING_2D),
            mk = ck === lk.h.RGBA32UI ? 16 : 8;
          kk && (lk.y.set(kk, mk), Qm(kk, xk * Hk * mk, xk, Hk, mk))
        }
        return hk
      })), (0, Wk.h)(kk, "texSubImage2D", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        return !lk.z.inProbe && Gk.length >= 9 && Gk[0] === lk.h.TEXTURE_2D && 0 === Gk[1] && function(kk, mk) {
          var Gk;
          const Qk = kk.getParameter(lk.h.TEXTURE_BINDING_2D),
            hk = Qk ? lk.O.get(Qk) : void 0;
          if (!hk) return;
          const [, , ck, xk, Hk, Jk] = mk;
          let dk = km(mk[8], null !== (Gk = mk[9]) && void 0 !== Gk ? Gk : 0);
          if (null === dk && "number" === typeof mk[8]) {
            const Gk = mm(kk, lk.h.PIXEL_UNPACK_BUFFER),
              Qk = Gk ? lk.O.get(Gk) : void 0;
            dk = Qk ? Qk.bytes.subarray(mk[8]) : null
          }
          if (null === dk) return void hk.missed++;
          const Zk = kk.getParameter(lk.h.UNPACK_ROW_LENGTH) || Hk,
            jk = kk.getParameter(lk.h.UNPACK_SKIP_ROWS),
            Mk = kk.getParameter(lk.h.UNPACK_SKIP_PIXELS),
            nk = hk.texelBytes;
          for (let ek = 0; ek < Jk; ek++) {
            const kk = ((jk + ek) * Zk + Mk) * nk,
              mk = ((xk + ek) * hk.width + ck) * nk;
            hk.bytes.set(dk.subarray(kk, kk + Hk * nk), mk)
          }
          cm("texture", hk, (xk * hk.width + ck) * nk, Hk * Jk * nk)
        }(this, Gk), hk
      })), (0, Wk.h)(kk, "copyTexSubImage2D", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = Gk[0] === lk.h.TEXTURE_2D ? this.getParameter(lk.h.TEXTURE_BINDING_2D) : null,
          ck = hk ? lk.O.get(hk) : void 0;
        return ck && ck.missed++, (0, Wk.f)(kk, this, Gk)
      })));
      for (const Gk of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Wk.h)(kk, Gk, (kk => function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        const ck = (0, Wk.f)(kk, this, Qk);
        return lk.z.inProbe || Jm(this, Gk, Qk), ck
      }));
      (0, Wk.h)(kk, "getExtension", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        const hk = (0, Wk.f)(kk, this, Gk);
        return hk && "object" === typeof hk && function(kk, mk, Gk) {
          const Qk = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(mk in Qk) || Gk.bloxdRenderDebug) return;
          Gk.bloxdRenderDebug = !0;
          for (const hk of Qk[mk]) {
            const mk = Gk[hk];
            "function" === typeof mk && (Gk[hk] = function() {
              for (var Qk = arguments.length, ck = new Array(Qk), xk = 0; xk < Qk; xk++) ck[xk] = arguments[xk];
              const Hk = (0, Wk.f)(mk, Gk, ck);
              return lk.z.inProbe || Jm(kk, hk, ck), Hk
            })
          }
        }(this, Gk[0], hk), hk
      }))
    }

    function cm(kk, mk, Gk, Qk) {
      rk[kk] += Qk, sk < 32 && mk.bytes.length >= 1 << 20 && (sk++, Pk(`upload ${kk} #${mk.id} +${Gk} ${Qk} B`))
    }

    function xm(kk) {
      if (!kk.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(kk) || /in uvec3 _p2vs_location0\b/.test(kk) ? "inst" : "tex"
    }

    function Hm(kk, mk, Gk) {
      var Qk;
      if (Gk.checked) return;
      Gk.checked = !0;
      const hk = kk.getProgramParameter(mk, lk.h.LINK_STATUS),
        ck = (null !== (Qk = kk.getProgramInfoLog(mk)) && void 0 !== Qk ? Qk : "").trim();
      var xk;
      null === Gk.terrain && hk || (Rk(`program ${(0,lk.K)(Gk)} ${null!==(xk=Gk.terrain)&&void 0!==xk?xk:"other"} link ${hk?"ok":"FAILED"}${ck?`: ${Lk(ck,300)}`:""}`), ck && Pk(`program ${(0,lk.K)(Gk)} link log:\n${Lk(ck)}`))
    }

    function Jm(kk, mk, Gk) {
      var Qk;
      const hk = kk.getParameter(lk.h.CURRENT_PROGRAM),
        ck = hk ? yk.get(hk) : void 0;
      if (!hk || !ck) return;
      const xk = null !== (Qk = ck.terrain) && void 0 !== Qk ? Qk : "other",
        {
          RM: Hk,
          instances: Jk
        } = function(kk, mk) {
          switch (kk) {
            case "drawArrays":
              return {
                RM: [
                  [mk[1], mk[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                RM: [
                  [mk[1], mk[2]]
                ], instances: mk[3]
              };
            case "drawElements":
              return {
                RM: [
                  [0, mk[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                RM: [
                  [0, mk[1]]
                ], instances: mk[4]
              };
            case "multiDrawArraysWEBGL": {
              const kk = mk[1],
                Gk = mk[3],
                Qk = mk[2],
                hk = mk[4],
                ck = [];
              for (let xk = 0; xk < mk[5]; xk++) ck.push([kk[Qk + xk], Gk[hk + xk]]);
              return {
                RM: ck,
                instances: 1
              }
            }
            default:
              return {
                RM: [], instances: 0
              }
          }
        }(mk, Gk),
        dk = "inst" === ck.terrain ? Jk : Hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return kk + Gk
        }), 0) / 6;
      if (fk[xk].draws++, fk[xk].faces += dk, null === ck.terrain) return;
      if (lk.z.context = kk, !ck.firstDraw) {
        ck.firstDraw = !0, Hm(kk, hk, ck), dm || (dm = !0, Rk(function(kk) {
          var mk;
          const Gk = kk.getParameter(lk.h.DEPTH_FUNC),
            Qk = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let hk = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in kk && kk.getParameter(lk.h.DRAW_FRAMEBUFFER_BINDING)) {
            const mk = kk;
            hk = mk.getFramebufferAttachmentParameter(lk.h.DRAW_FRAMEBUFFER, lk.h.DEPTH_ATTACHMENT, lk.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(mk.getFramebufferAttachmentParameter(lk.h.DRAW_FRAMEBUFFER,lk.h.DEPTH_ATTACHMENT,lk.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(mk.getFramebufferAttachmentParameter(lk.h.DRAW_FRAMEBUFFER,lk.h.DEPTH_ATTACHMENT,lk.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const ck = kk.getParameter(lk.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(mk=Qk[Gk])&&void 0!==mk?mk:`0x${Gk.toString(16)}`} clear ${ck}${516===Gk||518===Gk?" (reverse-Z)":""}, samples ${String(kk.getParameter(lk.h.SAMPLES))}, ${hk}`
        }(kk)));
        const Gk = kk.getError();
        Gk !== lk.h.NO_ERROR && Fk.gl < Wk.b && (Fk.gl++, Rk(`GL error 0x${Gk.toString(16)} after program ${(0,lk.K)(ck)}'s first terrain draw (${mk})`))
      }
      const Zk = lk.z.pendingCheck;
      null !== Zk && (Zk.terrainDraws++, Zk.draws.length < Wk.d && ik(kk, hk, ck, mk, Hk, Jk))
    }
    let dm = !1;
    const Zm = new WeakSet;
    var jm = Gk(6911),
      Mm = Gk(7581);
    const nm = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let em = !1;
    const Xm = new WeakSet,
      Um = new WeakMap,
      gm = new WeakMap,
      lm = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let pm = 0,
      qm = !1,
      Cm = null,
      om = {
        draws: 0,
        faces: 0
      };

    function Rm(kk) {
      const mk = globalThis[kk];
      return null === mk || void 0 === mk ? void 0 : mk.prototype
    }

    function Pm(kk) {
      return kk && "function" === typeof kk[Symbol.iterator] ? [...kk].sort().join(" ") : ""
    }

    function Lm(kk, mk) {
      const Gk = null !== kk && void 0 !== kk ? kk : {},
        Qk = null !== mk && void 0 !== mk ? mk : Object.keys(Object.getPrototypeOf(Gk)).concat(Object.keys(Gk));
      return [...new Set(Qk)].filter((kk => "number" === typeof Gk[kk])).map((kk => `${kk} ${String(Gk[kk])}`)).join(", ")
    }

    function im(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = mk.vertex) && void 0 !== Gk ? Gk : {};
      if (Qk.module && Xm.has(Qk.module)) {
        var hk;
        const Gk = String(null !== (hk = Qk.entryPoint) && void 0 !== hk ? hk : "");
        if (Gk.startsWith("vs_packed") && Um.set(kk, Gk), !qm) {
          var ck, xk, Hk, Jk, dk;
          qm = !0;
          const kk = null !== (ck = mk.depthStencil) && void 0 !== ck ? ck : {},
            Qk = null !== (xk = mk.multisample) && void 0 !== xk ? xk : {},
            hk = String(null !== (Hk = kk.depthCompare) && void 0 !== Hk ? Hk : "");
          Rk(`WebGPU terrain pipeline ${Gk}: depth ${String(null!==(Jk=kk.format)&&void 0!==Jk?Jk:"none")} ${hk}${hk.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(dk=Qk.count)&&void 0!==dk?dk:1)}`)
        }
      }
    }

    function Im(kk) {
      (0, Wk.h)(kk, "setPipeline", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return gm.set(this, Gk[0]), (0, Wk.f)(kk, this, Gk)
      }));
      for (const mk of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Wk.h)(kk, mk, (kk => function() {
        const Gk = gm.get(this),
          Qk = Gk ? Um.get(Gk) : void 0;
        for (var hk = arguments.length, ck = new Array(hk), xk = 0; xk < hk; xk++) ck[xk] = arguments[xk];
        return void 0 !== Qk && Tm(mk, Qk, ck), (0, Wk.f)(kk, this, ck)
      }))
    }

    function Tm(kk, mk, Gk) {
      var Qk;
      (om.draws++, "draw" === kk || "drawIndexed" === kk) && (om.faces += Gk[0] * (null !== (Qk = Gk[1]) && void 0 !== Qk ? Qk : 1) / 6);
      if (null !== Cm && Cm.length < Wk.d) {
        const Qk = ("draw" === kk ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === kk ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((mk, Qk) => {
          const hk = kk.endsWith("Indirect") ? Gk[1] : Gk[Qk];
          return `${mk} ${String(null!==hk&&void 0!==hk?hk:"instances"===mk?1:0)}`
        }));
        Cm.push(`  ${mk} ${kk} ${Qk.join(" ")}`)
      }
    }

    function Sm() {
      if (em || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      em = !0, (0, Wk.h)(Rm("GPU"), "requestAdapter", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return (0, Wk.f)(kk, this, Gk).then((kk => {
          var mk;
          kk ? function(kk) {
            var mk;
            const Gk = null !== (mk = kk.info) && void 0 !== mk ? mk : {};
            Rk(`WebGPU adapter ${["vendor","architecture","device","description"].map((kk=>{var mk;return`${kk} "${String(null!==(mk=Gk[kk])&&void 0!==mk?mk:"")}"`})).join(" ")}${kk.isFallbackAdapter?" (fallback)":""}`), Rk(`WebGPU adapter features ${Pm(kk.features)}`), Rk(`WebGPU adapter limits ${Lm(kk.limits,nm)}`), Pk(`WebGPU adapter all limits ${Lm(kk.limits,null)}`)
          }(kk) : Rk(`WebGPU requestAdapter(${JSON.stringify(null!==(mk=Gk[0])&&void 0!==mk?mk:{})}) gave none`);
          return kk
        }))
      })), (0, Wk.h)(Rm("GPUAdapter"), "requestDevice", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return (0, Wk.f)(kk, this, Gk).then((kk => (function(kk) {
          Rk(`WebGPU device features ${Pm(kk.features)}`), Rk(`WebGPU device limits ${Lm(kk.limits,nm)}`), kk.addEventListener("uncapturederror", (kk => {
            if (lm.uncaptured < Wk.b) {
              var mk, Gk, Qk;
              lm.uncaptured++;
              const hk = kk.error;
              Rk(`WebGPU uncaptured ${null!==(mk=null===hk||void 0===hk||null===(Gk=hk.constructor)||void 0===Gk?void 0:Gk.name)&&void 0!==mk?mk:"error"}: ${Lk(String(null!==(Qk=null===hk||void 0===hk?void 0:hk.message)&&void 0!==Qk?Qk:""),600)}`)
            }
          }));
          const mk = kk.lost;
          null === mk || void 0 === mk || mk.then((kk => {
            var mk;
            Rk(`WebGPU device lost (${String(kk.reason)}): ${Lk(String(null!==(mk=kk.message)&&void 0!==mk?mk:""),600)}`)
          }))
        }(kk), kk)), (kk => {
          throw Rk(`WebGPU requestDevice failed: ${String(kk)}`), kk
        }))
      }));
      const kk = Rm("GPUDevice");
      (0, Wk.h)(kk, "createShaderModule", (kk => function() {
        for (var mk, Gk, Qk = arguments.length, hk = new Array(Qk), ck = 0; ck < Qk; ck++) hk[ck] = arguments[ck];
        const xk = (0, Wk.f)(kk, this, hk);
        return function(kk, mk) {
          const Gk = mk.includes("decodeQuad");
          Gk && Xm.add(kk);
          const Qk = kk.getCompilationInfo;
          null === Qk || void 0 === Qk || Qk.call(kk).then((kk => {
            if (0 === kk.messages.length && !Gk) return;
            const mk = {};
            for (const Gk of kk.messages) {
              var Qk;
              mk[String(Gk.type)] = (null !== (Qk = mk[String(Gk.type)]) && void 0 !== Qk ? Qk : 0) + 1
            }
            const hk = kk.messages.map((kk => `${String(kk.type)} ${String(kk.lineNum)}:${String(kk.linePos)} ${String(kk.message)}`)).join("\n");
            lm.compile < Wk.b && (lm.compile++, Rk(`WebGPU ${Gk?"terrain ":""}shader module compiled: ${JSON.stringify(mk)}${hk?` first: ${Lk(hk.split("\n")[0],300)}`:""}`)), hk && Pk(`WebGPU shader module messages:\n${Lk(hk)}`)
          }))
        }(xk, String(null !== (mk = (null !== (Gk = hk[0]) && void 0 !== Gk ? Gk : {}).code) && void 0 !== mk ? mk : "")), xk
      })), (0, Wk.h)(kk, "createRenderPipeline", (kk => function() {
        for (var mk, Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
        const ck = (0, Wk.f)(kk, this, Qk);
        return im(ck, null !== (mk = Qk[0]) && void 0 !== mk ? mk : {}), ck
      })), (0, Wk.h)(kk, "createRenderPipelineAsync", (kk => function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return (0, Wk.f)(kk, this, Gk).then((kk => {
          var mk;
          return im(kk, null !== (mk = Gk[0]) && void 0 !== mk ? mk : {}), kk
        }), (kk => {
          var mk;
          throw function(kk, mk) {
            var Gk, Qk, hk;
            if (lm.rejected >= Wk.b) return;
            lm.rejected++;
            const {
              reason: ck,
              message: xk
            } = null !== mk && void 0 !== mk ? mk : {}, Hk = String(null !== (Gk = (null !== (Qk = kk.vertex) && void 0 !== Qk ? Qk : {}).entryPoint) && void 0 !== Gk ? Gk : "");
            Rk(`WebGPU pipeline "${String(null!==(hk=kk.label)&&void 0!==hk?hk:"")}" ${Hk} rejected (${String(null!==ck&&void 0!==ck?ck:"no reason")}): ${Lk(String(null!==xk&&void 0!==xk?xk:mk),600)}`)
          }(null !== (mk = Gk[0]) && void 0 !== mk ? mk : {}, kk), kk
        }))
      })), (0, Wk.h)(Rm("GPUCanvasContext"), "configure", (kk => function() {
        for (var mk, Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
        const ck = null !== (mk = Qk[0]) && void 0 !== mk ? mk : {};
        var xk, Hk;
        pm++ < 3 && Rk(`WebGPU canvas ${String(ck.format)} ${String(null!==(xk=ck.colorSpace)&&void 0!==xk?xk:"srgb")} alpha ${String(null!==(Hk=ck.alphaMode)&&void 0!==Hk?Hk:"opaque")}`);
        return (0, Wk.f)(kk, this, Qk)
      })), Im(Rm("GPURenderPassEncoder")), Im(Rm("GPURenderBundleEncoder"))
    }
    const um = 1e4,
      Dm = 6e4,
      am = 5e3,
      wm = 3e3,
      Em = 100;
    let Ym = null,
      Om = !1,
      Km = {
        ...jm.d
      },
      bm = !1,
      tm = null,
      Bm = 0,
      Nm = () => {};
    const Wm = new Promise((kk => {
      Nm = kk
    }));

    function Vm() {
      var kk;
      Om || (Om = !0, Km = Object.assign(window.bloxdRenderDebug ??= {
        ...jm.d
      }, {
        faceCull: "0" === (0, ck.q)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (kk = (0, ck.q)("adrenoProbe")) && void 0 !== kk ? kk : ""
      }), Rk("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Vk || "undefined" === typeof window || (Vk = !0, "undefined" !== typeof WebGL2RenderingContext && hm(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && hm(WebGLRenderingContext.prototype, !1)), Sm(), (0, ck.e)("renderProbe", (() => {
        rm("console")
      })), Fm(), setInterval(kG, am))
    }

    function zm(kk) {
      var mk, Gk;
      Vm(), Ym = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== mk ? mk : null;
      const Qk = `, renderer param ${null!==(Gk=(0,ck.q)("renderer"))&&void 0!==Gk?Gk:"none"}, faceCull ${"0"===Km.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Km.adrenoProbe||"none"}`;
      Rk(`${(0,Mm.e)(kk)}${null===kk?"":Qk}`)
    }

    function Am() {
      const kk = performance.now(),
        mk = ym(Wm, um, Dm).then((mk => rm(`${Math.round((performance.now()-kk)/1e3)} s after playable${mk?"":", no terrain drawn yet"}`)));
      (0, hk.c)(Rk, (async () => {
        await mk, await tm
      }))
    }
    async function ym(kk, mk, Gk) {
      const hk = (0, Qk.e)(Gk).then((() => !1));
      return await (0, Qk.e)(mk), Promise.race([kk.then((() => !0)), hk])
    }

    function Fm() {
      requestAnimationFrame((() => {
        Bm++, Fm()
      }))
    }

    function fm() {
      var kk, mk, Gk;
      if (bm) return;
      (bm = !0, Rk(`renderer caps ${null!==(kk=Km.caps)&&void 0!==kk?kk:"(not noted)"}; terrain fetch ${null!==(mk=Km.fetch)&&void 0!==mk?mk:"(not noted)"}`), Km.adrenoProbe) && Rk(`adrenoProbe ${Km.adrenoProbe} asked; in force (storage fetch only): ${null!==(Gk=Km.probe)&&void 0!==Gk?Gk:"(not noted)"}`);
      const Qk = lk.z.context;
      if (Qk) {
        for (const kk of function(kk) {
            var mk;
            const Gk = [],
              Qk = kk.getExtension("WEBGL_debug_renderer_info"),
              hk = Qk ? kk.getParameter(Qk.UNMASKED_VENDOR_WEBGL) : "(masked)",
              ck = Qk ? kk.getParameter(Qk.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Gk.push(`GL ${String(kk.getParameter(kk.VERSION))} | ${String(kk.getParameter(kk.SHADING_LANGUAGE_VERSION))} | ${String(kk.getParameter(kk.VENDOR))} / ${String(kk.getParameter(kk.RENDERER))}`), Gk.push(`GL unmasked ${hk} / ${ck}`);
            const xk = [
              ["MAX_TEXTURE_SIZE", kk.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", kk.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", kk.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", kk.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", kk.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", kk.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", kk.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in kk && xk.push(["MAX_UNIFORM_BLOCK_SIZE", kk.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", kk.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", kk.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", kk.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Gk.push(`GL limits ${xk.map((mk=>{let[Gk,Qk]=mk;return`${Gk} ${String(kk.getParameter(Qk))}`})).join(", ")}`);
            const Hk = (mk, Gk) => {
              const Qk = kk.getShaderPrecisionFormat(mk, kk.HIGH_FLOAT),
                hk = kk.getShaderPrecisionFormat(mk, kk.HIGH_INT);
              return `${Gk} highp float ${Qk?`${Qk.rangeMin}/${Qk.rangeMax}/${Qk.precision}`:"?"} int ${hk?`${hk.rangeMin}/${hk.rangeMax}/${hk.precision}`:"?"}`
            };
            Gk.push(`GL precision ${Hk(kk.VERTEX_SHADER,"VS")}, ${Hk(kk.FRAGMENT_SHADER,"FS")}`);
            const Jk = kk.getContextAttributes();
            return Gk.push(`GL context ${JSON.stringify(Jk)} drawingBuffer ${kk.drawingBufferWidth}x${kk.drawingBufferHeight}${"drawingBufferFormat"in kk?` format 0x${Number(kk.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in kk?` ${String(kk.drawingBufferColorSpace)}`:""}`), Gk.push(`GL extensions ${(null!==(mk=kk.getSupportedExtensions())&&void 0!==mk?mk:[]).join(" ")}`), Gk
          }(Qk)) Rk(kk);
        ! function() {
          if (!lk.z.context) return;
          let kk = 0,
            mk = 0;
          for (const [Gk, Qk] of lk.E) !Qk.gl.isContextLost() && Qk.gl.isProgram(Gk) && (mk++, Hm(Qk.gl, Gk, Qk), null !== Qk.terrain && kk++);
          Rk(`programs: ${mk} live of ${lk.E.length} linked, ${kk} packed terrain; CPU page copies ${Math.round(lk.z.shadowBytes/1048576)} MiB (${lk.z.uncopied} over budget)`)
        }()
      }
    }

    function rm(kk) {
      return tm ??= async function(kk) {
        fm(), "webgpu" === Ym ? (sm(), "1" === Km.slotCheck && Rk("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Km.slotCheck = "1", await
          function(kk) {
            if (null !== Cm) return Promise.resolve();
            const mk = [];
            return Cm = mk, new Promise((Gk => {
              setTimeout((() => {
                Cm = null, Rk(`WebGPU draw ranges (${kk}): ${mk.length} terrain draws recorded in a second (first ${Wk.d}; bundles replay without new ones)`);
                for (const kk of mk) Rk(kk);
                Gk()
              }), 1e3)
            }))
          }(kk), await async function() {
            if (await (0, jm.l)(Km, "slotCheck", ["1"], wm, Em), "1" === Km.slotCheck) return void Rk(`slot check: no answer in ${wm} ms (only the storage fetch has one; a later answer logs on its own)`);
            sm()
          }()) : await Nk(kk);
        Rk(`check (${kk}) done: bloxdDebug.save() downloads it all`)
      }(kk).catch((mk => {
        Rk(`check (${kk}) failed: ${String(mk)}`)
      })).finally((() => {
        tm = null
      })), tm
    }

    function sm() {
      void 0 !== Km.slotCheck && "1" !== Km.slotCheck && (Rk(Km.slotCheck), delete Km.slotCheck)
    }

    function kG() {
      const kk = kk => Bm ? (kk / Bm).toFixed(1) : "0",
        mk = function() {
          const kk = om;
          return om = {
            draws: 0,
            faces: 0
          }, kk
        }(),
        Gk = function() {
          const kk = fk;
          return fk = {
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
          }, kk
        }(),
        Qk = function() {
          const kk = rk;
          return rk = {
            buffer: 0,
            texture: 0
          }, kk
        }();
      sm(), ("webgpu" === Ym ? mk.draws : Gk.inst.draws + Gk.tex.draws) > 0 && Nm();
      const hk = "webgpu" === Ym ? [`terrain ${kk(mk.draws)} draws ${kk(mk.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((kk => Gk[kk].draws > 0)).map((mk => `${mk} ${kk(Gk[mk].draws)} draws ${kk(Gk[mk].faces)} faces a frame`));
      Rk(`${Bm} frames: ${hk.join(", ")||"no draws"}; uploaded ${Math.round(Qk.buffer/1024)} KiB to buffers, ${Math.round(Qk.texture/1024)} KiB to data textures`), Bm = 0
    }
  },
  7568: (kk, mk, Gk) => {
    Gk.d(mk, {
      D: () => Lk,
      E: () => lk,
      G: () => ck,
      K: () => gk,
      O: () => pk,
      c: () => Jk,
      e: () => dk,
      f: () => Zk,
      h: () => Qk,
      i: () => Xk,
      j: () => Hk,
      m: () => jk,
      p: () => Mk,
      q: () => hk,
      s: () => nk,
      u: () => Uk,
      w: () => xk,
      x: () => ek,
      y: () => qk,
      z: () => Ck
    });
    const Qk = {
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
      hk = "_vs2fs_location0";

    function ck(kk) {
      return kk.replace(`\nvec3 ${hk} = vec3(0);\n`, `\nout vec3 ${hk};\n`)
    }
    const xk = 0,
      Hk = 4,
      Jk = 6,
      dk = [0, 1, 2, 0, 2, 3],
      Zk = 2048,
      jk = 4,
      Mk = 256,
      nk = 64,
      ek = 268435456,
      Xk = 65536,
      Uk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const lk = [],
      pk = new WeakMap,
      qk = new WeakMap,
      Ck = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rk = 1;
    const Pk = new WeakMap;

    function Lk(kk) {
      if (null === kk) return 0;
      let mk = Pk.get(kk);
      return void 0 === mk && (mk = Rk++, Pk.set(kk, mk)), mk
    }
  },
  7571: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck,
      f: () => xk,
      h: () => Hk
    });
    var Qk = Gk(7574);
    const hk = 20,
      ck = 24,
      xk = Reflect.apply;

    function Hk(kk, mk, Gk) {
      if (!kk) return;
      const hk = kk[mk];
      if ("function" === typeof hk) {
        const ck = Gk(hk);
        kk[mk] = ck, (0, Qk.m)(ck, hk)
      }
    }
  },
  7581: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(5939);

    function hk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Qk.e)();
      if (null === kk) return "backend: none picked (no renderer build)";
      const hk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none",
        ck = null !== (mk = kk.featureLevel) && void 0 !== mk ? mk : kk.adapter ? "core" : "none",
        xk = null === Gk ? "" : `, android_compat_webgpu_v1 ${Gk}`;
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${hk}, featureLevel ${ck}${xk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);