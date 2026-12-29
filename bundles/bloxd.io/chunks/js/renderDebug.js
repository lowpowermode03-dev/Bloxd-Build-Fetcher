export const id = 67;
export const ids = [67];
export const modules = {
  8110: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh
    });
    var xh = Bh(19),
      Vh = Bh(23),
      kh = Bh(1578),
      Oh = Bh(2275);
    const vh = 3e4,
      Zh = 1e3;

    function Rh() {
      return "visible" === document.visibilityState && "inGame" === xh.d.get("gameState") && (0, kh.E)()
    }

    function nh(hh, bh) {
      (0, Oh.o)() || function(hh, bh, Bh) {
        let xh = 0;
        const Vh = setInterval((() => {
          bh() && (xh += Zh, xh >= hh && (clearInterval(Vh), Bh()))
        }), Zh)
      }(vh, Rh, (() => {
        bh().then((() => {
          hh(`saved for the player after ${vh/1e3} s of play`), (0, Oh.G)(), Vh.i.OW("chat", {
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
  8104: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      installRenderDebug: () => eb,
      renderDebugPlayable: () => yb,
      startRenderDebug: () => Gb,
      waitForDraw: () => Pb
    });
    var xh = Bh(2329),
      Vh = Bh(8110),
      kh = Bh(2275);
    const Oh = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function vh(hh) {
      return 7 & hh
    }

    function Zh(hh) {
      return hh >>> 11 & 1
    }

    function Rh(hh) {
      return [1 + (hh >>> 18 & 63), 1 + (hh >>> 24 & 63)]
    }
    const nh = 9 / 16,
      oh = 7 / 16,
      Wh = 9 / 16;

    function Th(hh, bh) {
      const [Bh, , xh] = hh, Vh = vh(xh), kh = function(hh, bh, Bh) {
        return bh + (1 === (22 >>> hh & 1) ? 4 - Bh : Bh) & 3
      }(Vh, Zh(xh), bh), Oh = Vh >>> 1, [Th, Hh] = Rh(Bh), th = 1 === kh || 2 === kh ? Th : 0, fh = kh >= 2 ? Hh : 0, Xh = [63 & Bh, Bh >>> 6 & 63, Bh >>> 12 & 63], Kh = [...Xh];
      return Kh[2 === Oh ? 0 : 2] += th, Kh[1 === Oh ? 0 : 1] += fh, Kh[1] += function(hh, bh, Bh) {
          if (hh >>> 21 & 1) return 0;
          const xh = bh >>> 1 !== 1;
          return (xh ? Bh >= 2 : 2 === bh) ? -(hh >>> 12 & 15) / 16 : xh ? (hh >>> 24 & 15) / 16 : 0
        }(xh, Vh, kh),
        function(hh, bh, Bh, xh) {
          if (0 === (hh >>> 21 & 1)) return;
          const Vh = hh >>> 25 & 15;
          if (0 !== Vh) {
            const kh = 3 === (hh >>> 22 & 3),
              Oh = kh ? (3 + 2 * (3 & Vh)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & Vh],
              vh = kh ? (5 + 2 * (Vh >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][Vh >>> 2],
              Zh = (hh >>> 22 & 1 ? bh >>> 1 === 2 : 1 === (hh >>> 24 & 1)) ? 0 : 2;
            xh[Zh] = Bh[Zh] + (xh[Zh] > Bh[Zh] ? vh : Oh)
          }
          if (hh >>> 22 & 1) xh[bh >>> 1] += 0 === (1 & bh) ? nh : -nh;
          else if (hh >>> 23 & 1) {
            const bh = hh >>> 24 & 1 ? 2 : 0;
            xh[bh] = Bh[bh] + (xh[bh] > Bh[bh] ? Wh : oh)
          }
        }(xh, Vh, Xh, Kh), Kh
    }

    function Hh(hh) {
      const bh = Math.max(...Rh(hh[0]));
      return 1 === bh ? "1" : bh <= 4 ? "2-4" : bh <= 16 ? "5-16" : "17-64"
    }
    const th = 16;

    function fh(hh) {
      let bh = 2166136261;
      for (let Bh = 0; Bh < hh.length; Bh++) bh = Math.imul(bh ^ hh[Bh], 16777619);
      return bh >>> 0
    }

    function Xh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const xh = Math.max(0, bh - Bh),
        Vh = Math.min(hh.length, bh + Bh),
        kh = [];
      for (let Oh = xh; Oh < Vh; Oh++) {
        const Bh = hh[Oh].toString(16).padStart(2, "0");
        kh.push(Oh === bh ? `[${Bh}]` : Bh)
      }
      return kh.join(" ")
    }
    var Kh = Bh(8114);
    class mh {
      constructor(hh, bh) {
        this.print = hh, this.now = bh, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ZW = [], this.dropped = 0
      }
      line(hh) {
        const bh = this.now();
        if (bh - this.second >= 1e3 && (this.second = bh, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(hh);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${hh} (the last line here: the rest go to bloxdDebug.save())` : hh)
      }
      keep(hh) {
        this.sections++, this.store(hh)
      }
      store(hh) {
        this.ZW.push(`${new Date(Date.now()).toISOString()} ${hh}`), this.ZW.length > 2e4 && (this.ZW.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ZW].join("\n")
      }
    }
    let wh = null;

    function lh() {
      if (null === wh) {
        const hh = new mh((hh => {
          (0, kh.h)("render", hh)
        }), (() => performance.now()));
        (0, kh.f)("render", (() => hh.dump())), wh = hh
      }
      return wh
    }

    function Ch(hh) {
      lh().line(hh)
    }

    function ih(hh) {
      lh().keep(hh)
    }

    function Yh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return hh.length <= bh ? hh : `${hh.slice(0,bh)}... (${hh.length-bh} more characters)`
    }

    function Qh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = Kh.H.pendingCheck;
      if (null === Oh) return;
      const vh = "undefined" !== typeof WebGL2RenderingContext && hh instanceof WebGL2RenderingContext,
        Zh = {
          gl: hh,
          program: Bh,
          call: xh,
          eW: Vh,
          instances: kh,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Oh.draws.push(Zh), vh) try {
        const xh = function(hh) {
          const bh = [],
            Bh = new Map,
            xh = Math.min(16, hh.getParameter(Kh.j.MAX_VERTEX_ATTRIBS));
          for (let Vh = 0; Vh < xh; Vh++) {
            if (!hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const xh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              kh = hh.getVertexAttribOffset(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_POINTER),
              Oh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              vh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_SIZE),
              Zh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Rh = "VERTEX_ATTRIB_ARRAY_INTEGER" in hh && hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              nh = "VERTEX_ATTRIB_ARRAY_DIVISOR" in hh ? hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Bh.set(Vh, {
              buffer: xh,
              offset: kh,
              stride: Oh
            }), bh.push(`@${Vh} buf#${(0,Kh.I)(xh)} +${kh} stride ${Oh} ${vh}x0x${Zh.toString(16)}${Rh?" int":""} div ${nh}`)
          }
          return {
            lines: bh,
            byLocation: Bh
          }
        }(hh);
        if (Zh.attributes = xh.lines, "inst" === Bh.terrain) {
          const {
            group: Vh,
            chunk: vh
          } = function(hh, bh, Bh) {
            const xh = bh.get(Kh.c),
              Vh = hh.getVertexAttrib(Kh.c, Kh.j.CURRENT_VERTEX_ATTRIB),
              kh = xh ? `+${xh.offset}` : Vh ? Array.from(Vh).slice(0, 3).join(",") : "?";
            let Oh = Bh.groups.get(kh);
            return void 0 === Oh && (Oh = Bh.groups.size, Bh.groups.set(kh, Oh)), {
              group: Oh,
              chunk: kh
            }
          }(hh, xh.byLocation, Oh);
          Zh.group = Vh, Zh.chunk = vh;
          for (const hh of [Kh.A, Kh.o]) {
            var Rh;
            const bh = null === (Rh = xh.byLocation.get(hh)) || void 0 === Rh ? void 0 : Rh.buffer;
            bh && Zh.pages.push({
              kind: "buf",
              buffer: bh
            })
          }! function(hh, bh, Bh, xh, Vh, kh, Oh) {
            const vh = xh.get(Kh.A),
              Zh = Oh.parts.get(kh);
            if (void 0 === Zh && Oh.parts.size >= Kh.p) return;
            const Rh = Math.min(Vh, Kh.w, Kh.s - (null !== Zh && void 0 !== Zh ? Zh : 0));
            if (null === vh || void 0 === vh || !vh.buffer || Rh <= 0) return;
            const nh = Lh(hh, bh, Bh);
            if (!nh) return;
            const oh = vh.stride || 12,
              Wh = Sh(hh, vh.buffer, vh.offset, (Rh - 1) * oh + 12),
              Th = new DataView(Wh.buffer),
              Hh = function(hh, bh) {
                const Bh = function(hh) {
                    const bh = gh.get(hh);
                    if (void 0 !== bh && (null === bh || hh.isProgram(bh))) return bh;
                    Kh.H.inProbe = !0;
                    let Bh = null;
                    try {
                      Bh = ph(hh, ah, Nh, "fed", "the record feed")
                    } finally {
                      Kh.H.inProbe = !1
                    }
                    return gh.set(hh, Bh), Bh
                  }(hh),
                  xh = Bh ? Jh(hh, Bh, bh, (() => {
                    hh.drawArraysInstanced(Kh.j.POINTS, 0, 1, bh)
                  }), "decode probe input (the record feed)") : null;
                return xh ? new Uint32Array(xh.buffer) : null
              }(hh, Rh);
            Hh || Oh.fed.failed++;
            const th = Jh(hh, nh, 4 * Rh, (() => {
              hh.drawArraysInstanced(Kh.j.POINTS, 0, 4, Rh)
            }));
            if (!th) return;
            Oh.parts.set(kh, (null !== Zh && void 0 !== Zh ? Zh : 0) + Rh);
            for (let fh = 0; fh < Rh; fh++) {
              const hh = fh * oh,
                bh = [Th.getUint32(hh, !0), Th.getUint32(hh + 4, !0), Th.getUint32(hh + 8, !0)],
                Bh = Hh ? [Hh[3 * fh], Hh[3 * fh + 1], Hh[3 * fh + 2]] : bh;
              Hh && (Oh.fed.records++, Bh.some(((hh, Bh) => hh !== bh[Bh])) && (Oh.fed.differing++, Oh.fed.first.length < 8 && Oh.fed.first.push(`part ${kh} instance ${fh}: fed ${Bh.map(ch).join(" ")} buffer ${bh.map(ch).join(" ")}`)));
              for (let xh = 0; xh < 4; xh++) {
                const hh = 3 * (4 * fh + xh);
                Oh.vertices.push({
                  record: Bh,
                  slot: xh,
                  group: kh,
                  gpu: [th[hh], th[hh + 1], th[hh + 2]]
                })
              }
            }
          }(hh, bh, Bh, xh.byLocation, kh, Vh, Oh)
        } else {
          const xh = Fh(hh, bh, 16),
            kh = Fh(hh, bh, 8);
          for (const hh of [xh, kh]) hh && Zh.pages.push({
            kind: "tex",
            texture: hh
          });
          xh && function(hh, bh, Bh, xh, Vh, kh) {
            if (kh.parts.size >= Kh.p) return;
            const Oh = Lh(hh, bh, Bh);
            if (!Oh) return;
            let vh = 6 * Kh.s;
            const Zh = [];
            for (const [Th, Hh] of Vh) {
              const hh = Math.min(Hh, vh, Math.max(6, 6 * Math.floor(Kh.s / Vh.length)));
              hh > 0 && (Zh.push([Th, hh]), vh -= hh)
            }
            const Rh = Zh.reduce(((hh, bh) => {
                let [, Bh] = bh;
                return hh + Bh
              }), 0),
              nh = Jh(hh, Oh, Rh, (() => {
                for (const [bh, Bh] of Zh) hh.drawArrays(Kh.j.POINTS, bh, Bh)
              }));
            if (!nh) return;
            let oh = 0;
            for (const [Th, Hh] of Zh) {
              const bh = Math.floor(Th / 6),
                Bh = Math.floor((Th + Hh - 1) / 6) - bh + 1,
                Vh = sh(hh, xh, Kh.h, bh, Bh);
              for (let hh = Th; hh < Th + Hh; hh++, oh++) {
                var Wh;
                const Bh = 4 * (Math.floor(hh / 6) - bh),
                  xh = [Vh[Bh], Vh[Bh + 1], Vh[Bh + 2]];
                kh.parts.set(Vh[Bh + 3], (null !== (Wh = kh.parts.get(Vh[Bh + 3])) && void 0 !== Wh ? Wh : 0) + (hh % 6 === 0 ? 1 : 0)), kh.vertices.push({
                  record: xh,
                  slot: Kh.g[hh % 6],
                  group: Vh[Bh + 3],
                  gpu: [nh[3 * oh], nh[3 * oh + 1], nh[3 * oh + 2]]
                })
              }
            }
          }(hh, bh, Bh, xh, Vh, Oh)
        }
      } catch (nh) {
        Ch(`decode probe failed on program ${(0,Kh.Q)(Bh)}: ${String(nh)}`)
      }
    }

    function Lh(hh, bh, Bh) {
      if (void 0 !== Bh.probe) return Bh.probe && dh(hh, bh, Bh.probe), Bh.probe;
      Bh.probe = null, Kh.H.inProbe = !0;
      try {
        Bh.probe = function(hh, bh) {
          return ph(hh, (0, Kh.M)(bh.vertex), bh.fragment, Kh.t, `program ${(0,Kh.Q)(bh)}'s twin`)
        }(hh, Bh)
      } finally {
        Kh.H.inProbe = !1
      }
      return Bh.probe && dh(hh, bh, Bh.probe), Bh.probe
    }

    function ph(hh, bh, Bh, xh, Vh) {
      const kh = [hh.createShader(Kh.j.VERTEX_SHADER), hh.createShader(Kh.j.FRAGMENT_SHADER)],
        Oh = hh.createProgram();
      if (!Oh || !kh[0] || !kh[1]) return null;
      hh.shaderSource(kh[0], bh), hh.shaderSource(kh[1], Bh);
      for (const Zh of kh) hh.compileShader(Zh), hh.attachShader(Oh, Zh);
      hh.transformFeedbackVaryings(Oh, [xh], Kh.j.INTERLEAVED_ATTRIBS), hh.linkProgram(Oh);
      for (const Zh of kh) hh.deleteShader(Zh);
      var vh;
      return hh.getProgramParameter(Oh, Kh.j.LINK_STATUS) ? Oh : (Ch(`decode probe: ${Vh} failed to link: ${Yh(null!==(vh=hh.getProgramInfoLog(Oh))&&void 0!==vh?vh:"",300)}`), hh.deleteProgram(Oh), null)
    }

    function dh(hh, bh, Bh) {
      const xh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORM_BLOCKS);
      for (let vh = 0; vh < xh; vh++) {
        const xh = hh.getActiveUniformBlockName(bh, vh),
          Vh = null === xh ? Kh.j.INVALID_INDEX : hh.getUniformBlockIndex(Bh, xh);
        Vh !== Kh.j.INVALID_INDEX && hh.uniformBlockBinding(Bh, Vh, hh.getActiveUniformBlockParameter(bh, vh, Kh.j.UNIFORM_BLOCK_BINDING))
      }
      const Vh = hh.getParameter(Kh.j.CURRENT_PROGRAM);
      hh.useProgram(Bh);
      const kh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORMS),
        Oh = hh.getActiveUniforms(bh, [...Array(kh).keys()], Kh.j.UNIFORM_BLOCK_INDEX);
      for (let vh = 0; vh < kh; vh++) {
        const xh = hh.getActiveUniform(bh, vh);
        if (!xh || -1 !== Oh[vh]) continue;
        const Vh = xh.name.replace(/\[0\]$/, "");
        for (let kh = 0; kh < xh.size; kh++) {
          const Oh = xh.size > 1 ? `${Vh}[${kh}]` : xh.name,
            vh = hh.getUniformLocation(bh, Oh),
            Zh = hh.getUniformLocation(Bh, Oh);
          vh && Zh && Ih(hh, Zh, xh.type, hh.getUniform(bh, vh))
        }
      }
      hh.useProgram(Vh)
    }

    function Ih(hh, bh, Bh, xh) {
      const Vh = ArrayBuffer.isView(xh) ? Array.from(xh) : [Number(xh)];
      switch (Bh) {
        case Kh.j.FLOAT:
          return void hh.uniform1f(bh, Vh[0]);
        case Kh.j.FLOAT_VEC2:
          return void hh.uniform2fv(bh, Vh);
        case Kh.j.FLOAT_VEC3:
          return void hh.uniform3fv(bh, Vh);
        case Kh.j.FLOAT_VEC4:
          return void hh.uniform4fv(bh, Vh);
        case Kh.j.FLOAT_MAT3:
          return void hh.uniformMatrix3fv(bh, !1, Vh);
        case Kh.j.FLOAT_MAT4:
          return void hh.uniformMatrix4fv(bh, !1, Vh);
        case Kh.j.UNSIGNED_INT:
          return void hh.uniform1ui(bh, Vh[0]);
        case Kh.j.UNSIGNED_INT_VEC2:
          return void hh.uniform2uiv(bh, Vh);
        case Kh.j.UNSIGNED_INT_VEC3:
          return void hh.uniform3uiv(bh, Vh);
        case Kh.j.UNSIGNED_INT_VEC4:
          return void hh.uniform4uiv(bh, Vh);
        case Kh.j.INT_VEC2:
          return void hh.uniform2iv(bh, Vh);
        case Kh.j.INT_VEC3:
          return void hh.uniform3iv(bh, Vh);
        case Kh.j.INT_VEC4:
          return void hh.uniform4iv(bh, Vh);
        default:
          hh.uniform1i(bh, Vh[0])
      }
    }

    function Jh(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const kh = hh.getParameter(Kh.j.CURRENT_PROGRAM),
        Oh = hh.getParameter(Kh.j.TRANSFORM_FEEDBACK_BINDING),
        vh = hh.getParameter(Kh.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Zh = hh.getParameter(Kh.j.COPY_READ_BUFFER_BINDING),
        Rh = hh.isEnabled(Kh.j.RASTERIZER_DISCARD),
        nh = hh.createTransformFeedback(),
        oh = hh.createBuffer();
      Kh.H.inProbe = !0;
      try {
        const kh = hh.getError();
        kh !== Kh.j.NO_ERROR && Ch(`GL error 0x${kh.toString(16)} pending before the decode probe (the renderer's)`), hh.useProgram(bh), hh.bindTransformFeedback(Kh.j.TRANSFORM_FEEDBACK, nh), hh.bindBuffer(Kh.j.TRANSFORM_FEEDBACK_BUFFER, oh), hh.bufferData(Kh.j.TRANSFORM_FEEDBACK_BUFFER, 12 * Bh, Kh.j.STREAM_READ), hh.bindBufferBase(Kh.j.TRANSFORM_FEEDBACK_BUFFER, 0, oh), hh.enable(Kh.j.RASTERIZER_DISCARD), hh.beginTransformFeedback(Kh.j.POINTS), xh(), hh.endTransformFeedback(), hh.bindBufferBase(Kh.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Oh = hh.getError();
        if (Oh !== Kh.j.NO_ERROR) return Ch(`${Vh}: GL error 0x${Oh.toString(16)} on the feedback draw`), null;
        const vh = new Float32Array(3 * Bh);
        return hh.bindBuffer(Kh.j.COPY_READ_BUFFER, oh), hh.getBufferSubData(Kh.j.COPY_READ_BUFFER, 0, vh), vh
      } finally {
        Rh || hh.disable(Kh.j.RASTERIZER_DISCARD), hh.bindTransformFeedback(Kh.j.TRANSFORM_FEEDBACK, Oh), hh.bindBuffer(Kh.j.TRANSFORM_FEEDBACK_BUFFER, vh), hh.bindBuffer(Kh.j.COPY_READ_BUFFER, Zh), hh.deleteTransformFeedback(nh), hh.deleteBuffer(oh), hh.useProgram(kh), Kh.H.inProbe = !1
      }
    }

    function Sh(hh, bh, Bh, xh) {
      const Vh = hh.getParameter(Kh.j.COPY_READ_BUFFER_BINDING),
        kh = new Uint8Array(xh);
      return hh.bindBuffer(Kh.j.COPY_READ_BUFFER, bh), hh.getBufferSubData(Kh.j.COPY_READ_BUFFER, Bh, kh), hh.bindBuffer(Kh.j.COPY_READ_BUFFER, Vh), kh
    }
    const ah = `#version 300 es\nlayout(location = ${Kh.A}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Nh = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      gh = new WeakMap;

    function Fh(hh, bh, Bh) {
      const xh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORMS),
        Vh = hh.getParameter(Kh.j.ACTIVE_TEXTURE);
      try {
        for (let Vh = 0; Vh < xh; Vh++) {
          const xh = hh.getActiveUniform(bh, Vh);
          if ((null === xh || void 0 === xh ? void 0 : xh.type) !== Kh.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const kh = hh.getUniformLocation(bh, xh.name),
            Oh = kh ? hh.getUniform(bh, kh) : -1;
          if (Oh < 0) continue;
          hh.activeTexture(Kh.j.TEXTURE0 + Oh);
          const vh = hh.getParameter(Kh.j.TEXTURE_BINDING_2D);
          if (vh && Kh.D.get(vh) === Bh) return vh
        }
        return null
      } finally {
        hh.activeTexture(Vh)
      }
    }

    function sh(hh, bh, Bh, xh, Vh) {
      const kh = new Uint32Array(4 * Vh),
        Oh = hh.getParameter(Kh.j.READ_FRAMEBUFFER_BINDING),
        vh = hh.createFramebuffer();
      hh.bindFramebuffer(Kh.j.READ_FRAMEBUFFER, vh), hh.framebufferTexture2D(Kh.j.READ_FRAMEBUFFER, Kh.j.COLOR_ATTACHMENT0, Kh.j.TEXTURE_2D, bh, 0);
      try {
        let bh = 0;
        for (; bh < Vh;) {
          const Oh = xh + bh,
            vh = Oh % Bh,
            Zh = Math.min(Vh - bh, Bh - vh);
          hh.readPixels(vh, Math.floor(Oh / Bh), Zh, 1, Kh.j.RGBA_INTEGER, Kh.j.UNSIGNED_INT, kh.subarray(4 * bh, 4 * (bh + Zh))), bh += Zh
        }
      } finally {
        hh.bindFramebuffer(Kh.j.READ_FRAMEBUFFER, Oh), hh.deleteFramebuffer(vh)
      }
      return kh
    }

    function qh(hh, bh, Bh) {
      let xh = 0,
        Vh = 0;
      for (let Zh = 0; Zh < bh.bytes.length; Zh += Kh.m) {
        xh++;
        const hh = Math.min(Zh + Kh.m, bh.bytes.length);
        fh(bh.bytes.subarray(Zh, hh)) !== fh(Bh.subarray(Zh, hh)) && Vh++
      }
      const kh = `${hh} ${bh.bytes.length} B cpu ${fh(bh.bytes).toString(16)} gpu ${fh(Bh).toString(16)}, ${Vh}/${xh} blocks differ${bh.missed?`, ${bh.missed} GPU-side writes uncopied`:""}`;
      if (0 === Vh) return kh;
      const {
        count: Oh,
        offsets: vh
      } = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const xh = Math.min(hh.length, bh.length);
        let Vh = Math.abs(hh.length - bh.length);
        const kh = [];
        for (let Oh = 0; Oh < xh; Oh++) hh[Oh] !== bh[Oh] && (Vh++, kh.length < Bh && kh.push(Oh));
        return {
          count: Vh,
          offsets: kh
        }
      }(bh.bytes, Bh);
      return ih([`${kh}: ${Oh} bytes differ`, ...vh.map((hh => `  +${hh}: cpu ${Xh(bh.bytes,hh)} | gpu ${Xh(Bh,hh)}`))].join("\n")), `${kh}: ${Oh} bytes differ, first at ${vh.join(", ")} (context in the saved file)`
    }

    function zh(hh) {
      if (0 === hh.vertices.length) return void Ch(`decode probe (${hh.reason}): no terrain draw probed (${hh.draws.length} seen)`);
      const bh = function(hh) {
          const bh = new Map;
          for (const xh of hh) {
            const hh = bh.get(xh.group);
            hh ? hh.push(xh) : bh.set(xh.group, [xh])
          }
          const Bh = {
            vertices: hh.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [xh, Vh] of bh) {
            const hh = new Map,
              bh = Vh.map((bh => {
                const Bh = Th(bh.record, bh.slot),
                  xh = [bh.gpu[0] - Bh[0], bh.gpu[1] - Bh[1], bh.gpu[2] - Bh[2]],
                  Vh = xh.map((hh => Math.round(64 * hh))).join(","),
                  kh = hh.get(Vh);
                return kh ? kh.count++ : hh.set(Vh, {
                  count: 1,
                  offset: xh
                }), Bh
              }));
            let kh = [0, 0, 0],
              Oh = 0;
            for (const Bh of hh.values()) Bh.count > Oh && (Oh = Bh.count, kh = Bh.offset);
            Bh.translations.set(xh, kh), Vh.forEach(((hh, xh) => {
              var Vh;
              const Oh = [bh[xh][0] + kh[0], bh[xh][1] + kh[1], bh[xh][2] + kh[2]];
              if (Oh.every(((bh, Bh) => {
                  return xh = hh.gpu[Bh], Vh = bh, Math.abs(xh - Vh) <= Math.max(.001, 1e-6 * Math.abs(Vh));
                  var xh, Vh
                }))) return;
              Bh.mismatches++, Bh.byDirection[vh(hh.record[2])]++, Bh.byDiagonal[Zh(hh.record[2])]++;
              const Rh = Hh(hh.record);
              Bh.byBand[Rh] = (null !== (Vh = Bh.byBand[Rh]) && void 0 !== Vh ? Vh : 0) + 1, Bh.first.length < th && Bh.first.push({
                ...hh,
                expected: Oh
              })
            }))
          }
          return Bh
        }(hh.vertices),
        Bh = bh.byDirection.map(((hh, bh) => hh ? `${Oh[bh]} ${hh}` : "")).filter(Boolean).join(" "),
        xh = Object.entries(bh.byBand).map((hh => {
          let [bh, Bh] = hh;
          return `${bh}: ${Bh}`
        })).join(" ");
      if (Ch(`decode probe (${hh.reason}): ${bh.mismatches}/${bh.vertices} vertices differ from the CPU decode over ${hh.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (bh.mismatches ? ` by direction [${Bh}] diagonal [0: ${bh.byDiagonal[0]} 1: ${bh.byDiagonal[1]}] extent [${xh}]` : "")), hh.fed.records > 0 || hh.fed.failed > 0) {
        Ch(`decode probe input: ${hh.fed.differing}/${hh.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (hh.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (hh.fed.failed ? `; the feed failed on ${hh.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const bh of hh.fed.first) Ch(`  ${bh}`)
      }
      for (const Vh of bh.first) {
        const [hh, bh, Bh] = Vh.record;
        Ch(`  mismatch part ${Vh.group} r0 ${hh.toString(16)} r1 ${bh.toString(16)} r2 ${Bh.toString(16)} slot ${Vh.slot} (${Oh[vh(Bh)]}): expected ${Vh.expected.map(Dh).join(",")} gpu ${Vh.gpu.map(Dh).join(",")}`)
      }
      ih(`decode probe translations: ${[...bh.translations].map((hh=>{let[bh,Bh]=hh;return`${bh}: ${Bh.map(Dh).join(",")}`})).join("; ")}`)
    }

    function ch(hh) {
      return hh.toString(16)
    }

    function Dh(hh) {
      return Number.isInteger(hh) ? String(hh) : hh.toFixed(3)
    }

    function jh(hh) {
      return null !== Kh.H.pendingCheck ? Promise.resolve() : new Promise((bh => {
        let Bh = !1;
        const xh = {
          reason: hh,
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
        Kh.H.pendingCheck = xh;
        const Vh = () => {
            Kh.H.pendingCheck = null;
            try {
              ! function(hh) {
                Ch(`draw ranges (${hh.reason}): ${hh.terrainDraws} terrain draws in the frame, the first ${hh.draws.length} here`);
                for (const bh of hh.draws) {
                  const hh = bh.eW.slice(0, 8).map((hh => {
                      let [bh, Bh] = hh;
                      return `${bh}+${Bh}`
                    })).join(" "),
                    Bh = bh.eW.length > 8 ? ` (+${bh.eW.length-8} ranges)` : "";
                  Ch(`  ${(0,Kh.Q)(bh.program)} ${bh.program.terrain} ${bh.call} ${hh}${Bh} x${bh.instances}${bh.group>=0?` part ${bh.group} chunk ${bh.chunk}`:""} | ${bh.attributes.join(" | ")}`)
                }
              }(xh), zh(xh);
              xh.draws.some((hh => "undefined" !== typeof WebGL2RenderingContext && hh.gl instanceof WebGL2RenderingContext)) || 0 === xh.draws.length ? function(hh) {
                const bh = [],
                  Bh = new Map;
                for (const xh of hh)
                  if ("undefined" !== typeof WebGL2RenderingContext && xh.gl instanceof WebGL2RenderingContext)
                    for (const hh of xh.pages) Bh.set("buf" === hh.kind ? hh.buffer : hh.texture, {
                      page: hh,
                      gl: xh.gl
                    });
                for (const [xh, {
                    page: Vh,
                    gl: kh
                  }] of Bh) {
                  const hh = Kh.S.get(xh);
                  if (!hh) {
                    bh.push(`${Vh.kind}#${(0,Kh.I)(xh)}: no CPU copy (${Kh.H.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Vh.kind) {
                    bh.push(qh(`buf#${hh.id}`, hh, Sh(kh, Vh.buffer, 0, hh.bytes.length)));
                    continue
                  }
                  const Bh = sh(kh, Vh.texture, hh.width, 0, hh.width * hh.height),
                    Oh = 16 === hh.texelBytes ? new Uint8Array(Bh.buffer) : new Uint8Array(new Uint16Array(Bh).buffer);
                  bh.push(qh(`tex#${hh.id} (${16===hh.texelBytes?"records":"light"})`, hh, Oh))
                }
                for (const xh of bh) Ch(`page readback ${xh}`)
              }(xh.draws) : Ch("page readback: none on WebGL1 (no buffer readback)")
            } catch (hh) {
              Ch(`check failed: ${String(hh)}`)
            }
            bh()
          },
          kh = () => {
            if (xh.draws.length > 0 && !Bh) return Bh = !0, void setTimeout(Vh, 0);
            Bh || requestAnimationFrame(kh)
          };
        requestAnimationFrame(kh), setTimeout((() => {
          Bh || (Bh = !0, Vh())
        }), 5e3)
      }))
    }
    var eh = Bh(8122);
    let Gh = !1;
    const yh = new WeakMap,
      Ph = new WeakMap,
      rh = new WeakMap,
      Uh = {
        gl: 0,
        lost: 0
      };
    let Ah = {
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
      Mh = {
        buffer: 0,
        texture: 0
      },
      Eh = 0;

    function uh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (hh instanceof ArrayBuffer) return new Uint8Array(hh, bh, Bh || void 0);
      if (!ArrayBuffer.isView(hh)) return null;
      const xh = "BYTES_PER_ELEMENT" in hh ? hh.BYTES_PER_ELEMENT : 1,
        Vh = hh.byteOffset + bh * xh,
        kh = Bh ? Bh * xh : hh.byteLength - bh * xh;
      return new Uint8Array(hh.buffer, Vh, Math.max(0, kh))
    }

    function hb(hh, bh) {
      const Bh = function(hh) {
        switch (hh) {
          case Kh.j.ARRAY_BUFFER:
            return Kh.j.ARRAY_BUFFER_BINDING;
          case Kh.j.ELEMENT_ARRAY_BUFFER:
            return Kh.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case Kh.j.COPY_READ_BUFFER:
            return Kh.j.COPY_READ_BUFFER_BINDING;
          case Kh.j.COPY_WRITE_BUFFER:
            return Kh.j.COPY_WRITE_BUFFER_BINDING;
          case Kh.j.UNIFORM_BUFFER:
            return Kh.j.UNIFORM_BUFFER_BINDING;
          case Kh.j.PIXEL_UNPACK_BUFFER:
            return Kh.j.PIXEL_UNPACK_BUFFER_BINDING;
          case Kh.j.TRANSFORM_FEEDBACK_BUFFER:
            return Kh.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(bh);
      return Bh ? hh.getParameter(Bh) : null
    }

    function bb(hh) {
      const bh = Kh.S.get(hh);
      bh && (Kh.H.shadowBytes -= bh.bytes.length, Kh.S.delete(hh))
    }

    function Bb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      bb(hh), Kh.H.shadowBytes + bh > Kh.C ? Kh.H.uncopied++ : (Kh.H.shadowBytes += bh, Kh.S.set(hh, {
        id: (0, Kh.I)(hh),
        bytes: new Uint8Array(bh),
        width: Bh,
        height: xh,
        texelBytes: Vh,
        missed: 0
      }))
    }

    function xb(hh, bh) {
      for (const Bh of ["deleteBuffer", "deleteTexture"])(0, eh.j)(hh, Bh, (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return Bh[0] && bb(Bh[0]), (0, eh.g)(hh, this, Bh)
      }));
      (0, eh.j)(hh, "shaderSource", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return Bh[0] && "string" === typeof Bh[1] && yh.set(Bh[0], Bh[1]), (0, eh.g)(hh, this, Bh)
      })), (0, eh.j)(hh, "attachShader", (hh => function() {
        for (var bh, Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
        const kh = xh[0],
          Oh = null !== (bh = Ph.get(kh)) && void 0 !== bh ? bh : [];
        return Oh.push(xh[1]), Ph.set(kh, Oh), (0, eh.g)(hh, this, xh)
      })), (0, eh.j)(hh, "linkProgram", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        return Kh.H.inProbe || function(hh, bh) {
          var Bh, xh, Vh;
          "undefined" !== typeof HTMLCanvasElement && hh.canvas instanceof HTMLCanvasElement && function(hh) {
            if (Rb.has(hh)) return;
            Rb.add(hh);
            for (const bh of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) hh.addEventListener(bh, (hh => {
              Uh.lost < eh.e && (Uh.lost++, Ch(`${bh}${"statusMessage"in hh?`: ${String(hh.statusMessage)}`:""}`))
            }))
          }(hh.canvas);
          Kh.H.context ??= hh;
          const kh = null !== (Bh = Ph.get(bh)) && void 0 !== Bh ? Bh : [];
          let Oh = "",
            vh = "";
          for (const nh of kh) {
            var Zh;
            const hh = null !== (Zh = yh.get(nh)) && void 0 !== Zh ? Zh : "";
            /\bgl_Position\b/.test(hh) ? Oh = hh : vh = hh
          }
          const Rh = {
            id: (0, Kh.I)(bh),
            name: null !== (xh = null === (Vh = Kh.y.exec(Oh)) || void 0 === Vh ? void 0 : Vh[1]) && void 0 !== xh ? xh : null,
            gl: hh,
            vertex: Oh,
            fragment: vh,
            terrain: kb(Oh),
            checked: !1,
            firstDraw: !1
          };
          if (rh.set(bh, Rh), Kh.K.push([bh, Rh]), null !== Rh.terrain) {
            const bh = kh.map((bh => {
              var Bh;
              return null !== (Bh = hh.getShaderInfoLog(bh)) && void 0 !== Bh ? Bh : ""
            })).filter((hh => "" !== hh.trim()));
            bh.length > 0 && ih(`program ${(0,Kh.Q)(Rh)} (${Rh.terrain}) shader logs:\n${Yh(bh.join("\n"))}`)
          }
        }(this, Bh[0]), Vh
      })), (0, eh.j)(hh, "bufferData", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        if (!Kh.H.inProbe) {
          const hh = hb(this, Bh[0]);
          if (hh) {
            var kh, Oh, vh;
            const bh = "number" === typeof Bh[1] ? null : uh(Bh[1], null !== (kh = Bh[3]) && void 0 !== kh ? kh : 0, null !== (Oh = Bh[4]) && void 0 !== Oh ? Oh : 0);
            var Zh;
            if (Bb(hh, "number" === typeof Bh[1] ? Bh[1] : null !== (vh = null === bh || void 0 === bh ? void 0 : bh.length) && void 0 !== vh ? vh : 0), bh) null === (Zh = Kh.S.get(hh)) || void 0 === Zh || Zh.bytes.set(bh)
          }
        }
        return Vh
      })), (0, eh.j)(hh, "bufferSubData", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        if (!Kh.H.inProbe) {
          var kh, Oh;
          const hh = hb(this, Bh[0]),
            bh = hh ? Kh.S.get(hh) : void 0,
            xh = uh(Bh[2], null !== (kh = Bh[3]) && void 0 !== kh ? kh : 0, null !== (Oh = Bh[4]) && void 0 !== Oh ? Oh : 0);
          if (bh && xh) {
            const hh = Bh[1];
            bh.bytes.set(xh.subarray(0, Math.max(0, bh.bytes.length - hh)), hh), Vb("buffer", bh, hh, xh.length)
          }
        }
        return Vh
      })), bh && ((0, eh.j)(hh, "copyBufferSubData", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        if (!Kh.H.inProbe) {
          const [hh, bh, xh, Vh, kh] = Bh, Oh = hb(this, hh), vh = hb(this, bh), Zh = Oh ? Kh.S.get(Oh) : void 0, Rh = vh ? Kh.S.get(vh) : void 0;
          Rh && (Zh ? Rh.bytes.set(Zh.bytes.slice(xh, xh + kh), Vh) : Rh.missed++)
        }
        return Vh
      })), (0, eh.j)(hh, "texStorage2D", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh),
          [, , kh, Oh, vh] = Bh;
        if (!Kh.H.inProbe && (kh === Kh.j.RGBA32UI || kh === Kh.j.RGBA16UI)) {
          const hh = this.getParameter(Kh.j.TEXTURE_BINDING_2D),
            bh = kh === Kh.j.RGBA32UI ? 16 : 8;
          hh && (Kh.D.set(hh, bh), Bb(hh, Oh * vh * bh, Oh, vh, bh))
        }
        return Vh
      })), (0, eh.j)(hh, "texSubImage2D", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        return !Kh.H.inProbe && Bh.length >= 9 && Bh[0] === Kh.j.TEXTURE_2D && 0 === Bh[1] && function(hh, bh) {
          var Bh;
          const xh = hh.getParameter(Kh.j.TEXTURE_BINDING_2D),
            Vh = xh ? Kh.S.get(xh) : void 0;
          if (!Vh) return;
          const [, , kh, Oh, vh, Zh] = bh;
          let Rh = uh(bh[8], null !== (Bh = bh[9]) && void 0 !== Bh ? Bh : 0);
          if (null === Rh && "number" === typeof bh[8]) {
            const Bh = hb(hh, Kh.j.PIXEL_UNPACK_BUFFER),
              xh = Bh ? Kh.S.get(Bh) : void 0;
            Rh = xh ? xh.bytes.subarray(bh[8]) : null
          }
          if (null === Rh) return void Vh.missed++;
          const nh = hh.getParameter(Kh.j.UNPACK_ROW_LENGTH) || vh,
            oh = hh.getParameter(Kh.j.UNPACK_SKIP_ROWS),
            Wh = hh.getParameter(Kh.j.UNPACK_SKIP_PIXELS),
            Th = Vh.texelBytes;
          for (let Hh = 0; Hh < Zh; Hh++) {
            const hh = ((oh + Hh) * nh + Wh) * Th,
              bh = ((Oh + Hh) * Vh.width + kh) * Th;
            Vh.bytes.set(Rh.subarray(hh, hh + vh * Th), bh)
          }
          Vb("texture", Vh, (Oh * Vh.width + kh) * Th, vh * Zh * Th)
        }(this, Bh), Vh
      })), (0, eh.j)(hh, "copyTexSubImage2D", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = Bh[0] === Kh.j.TEXTURE_2D ? this.getParameter(Kh.j.TEXTURE_BINDING_2D) : null,
          kh = Vh ? Kh.S.get(Vh) : void 0;
        return kh && kh.missed++, (0, eh.g)(hh, this, Bh)
      })));
      for (const Bh of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, eh.j)(hh, Bh, (hh => function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        const kh = (0, eh.g)(hh, this, xh);
        return Kh.H.inProbe || vb(this, Bh, xh), kh
      }));
      (0, eh.j)(hh, "getExtension", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        const Vh = (0, eh.g)(hh, this, Bh);
        return Vh && "object" === typeof Vh && function(hh, bh, Bh) {
          const xh = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(bh in xh) || Bh.bloxdRenderDebug) return;
          Bh.bloxdRenderDebug = !0;
          for (const Vh of xh[bh]) {
            const bh = Bh[Vh];
            "function" === typeof bh && (Bh[Vh] = function() {
              for (var xh = arguments.length, kh = new Array(xh), Oh = 0; Oh < xh; Oh++) kh[Oh] = arguments[Oh];
              const vh = (0, eh.g)(bh, Bh, kh);
              return Kh.H.inProbe || vb(hh, Vh, kh), vh
            })
          }
        }(this, Bh[0], Vh), Vh
      }))
    }

    function Vb(hh, bh, Bh, xh) {
      Mh[hh] += xh, Eh < 32 && bh.bytes.length >= 1 << 20 && (Eh++, ih(`upload ${hh} #${bh.id} +${Bh} ${xh} B`))
    }

    function kb(hh) {
      if (!hh.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(hh) || /in uvec3 _p2vs_location0\b/.test(hh) ? "inst" : "tex"
    }

    function Ob(hh, bh, Bh) {
      var xh;
      if (Bh.checked) return;
      Bh.checked = !0;
      const Vh = hh.getProgramParameter(bh, Kh.j.LINK_STATUS),
        kh = (null !== (xh = hh.getProgramInfoLog(bh)) && void 0 !== xh ? xh : "").trim();
      var Oh;
      null === Bh.terrain && Vh || (Ch(`program ${(0,Kh.Q)(Bh)} ${null!==(Oh=Bh.terrain)&&void 0!==Oh?Oh:"other"} link ${Vh?"ok":"FAILED"}${kh?`: ${Yh(kh,300)}`:""}`), kh && ih(`program ${(0,Kh.Q)(Bh)} link log:\n${Yh(kh)}`))
    }

    function vb(hh, bh, Bh) {
      var xh;
      const Vh = hh.getParameter(Kh.j.CURRENT_PROGRAM),
        kh = Vh ? rh.get(Vh) : void 0;
      if (!Vh || !kh) return;
      const Oh = null !== (xh = kh.terrain) && void 0 !== xh ? xh : "other",
        {
          eW: vh,
          instances: Zh
        } = function(hh, bh) {
          switch (hh) {
            case "drawArrays":
              return {
                eW: [
                  [bh[1], bh[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                eW: [
                  [bh[1], bh[2]]
                ], instances: bh[3]
              };
            case "drawElements":
              return {
                eW: [
                  [0, bh[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                eW: [
                  [0, bh[1]]
                ], instances: bh[4]
              };
            case "multiDrawArraysWEBGL": {
              const hh = bh[1],
                Bh = bh[3],
                xh = bh[2],
                Vh = bh[4],
                kh = [];
              for (let Oh = 0; Oh < bh[5]; Oh++) kh.push([hh[xh + Oh], Bh[Vh + Oh]]);
              return {
                eW: kh,
                instances: 1
              }
            }
            default:
              return {
                eW: [], instances: 0
              }
          }
        }(bh, Bh),
        Rh = "inst" === kh.terrain ? Zh : vh.reduce(((hh, bh) => {
          let [, Bh] = bh;
          return hh + Bh
        }), 0) / 6;
      if (Ah[Oh].draws++, Ah[Oh].faces += Rh, null === kh.terrain) return;
      if (Kh.H.context = hh, !kh.firstDraw) {
        kh.firstDraw = !0, Ob(hh, Vh, kh), Zb || (Zb = !0, Ch(function(hh) {
          var bh;
          const Bh = hh.getParameter(Kh.j.DEPTH_FUNC),
            xh = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Vh = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in hh && hh.getParameter(Kh.j.DRAW_FRAMEBUFFER_BINDING)) {
            const bh = hh;
            Vh = bh.getFramebufferAttachmentParameter(Kh.j.DRAW_FRAMEBUFFER, Kh.j.DEPTH_ATTACHMENT, Kh.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(bh.getFramebufferAttachmentParameter(Kh.j.DRAW_FRAMEBUFFER,Kh.j.DEPTH_ATTACHMENT,Kh.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(bh.getFramebufferAttachmentParameter(Kh.j.DRAW_FRAMEBUFFER,Kh.j.DEPTH_ATTACHMENT,Kh.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const kh = hh.getParameter(Kh.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(bh=xh[Bh])&&void 0!==bh?bh:`0x${Bh.toString(16)}`} clear ${kh}${516===Bh||518===Bh?" (reverse-Z)":""}, samples ${String(hh.getParameter(Kh.j.SAMPLES))}, ${Vh}`
        }(hh)));
        const Bh = hh.getError();
        Bh !== Kh.j.NO_ERROR && Uh.gl < eh.e && (Uh.gl++, Ch(`GL error 0x${Bh.toString(16)} after program ${(0,Kh.Q)(kh)}'s first terrain draw (${bh})`))
      }
      const nh = Kh.H.pendingCheck;
      null !== nh && (nh.terrainDraws++, nh.draws.length < eh.f && Qh(hh, Vh, kh, bh, vh, Zh))
    }
    let Zb = !1;
    const Rb = new WeakSet;
    var nb = Bh(7456),
      ob = Bh(8126);
    const Wb = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Tb = !1;
    const Hb = new WeakSet,
      tb = new WeakMap,
      fb = new WeakMap,
      Xb = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Kb = 0,
      mb = !1,
      wb = null,
      lb = {
        draws: 0,
        faces: 0
      };

    function Cb(hh) {
      const bh = globalThis[hh];
      return null === bh || void 0 === bh ? void 0 : bh.prototype
    }

    function ib(hh) {
      return hh && "function" === typeof hh[Symbol.iterator] ? [...hh].sort().join(" ") : ""
    }

    function Yb(hh, bh) {
      const Bh = null !== hh && void 0 !== hh ? hh : {},
        xh = null !== bh && void 0 !== bh ? bh : Object.keys(Object.getPrototypeOf(Bh)).concat(Object.keys(Bh));
      return [...new Set(xh)].filter((hh => "number" === typeof Bh[hh])).map((hh => `${hh} ${String(Bh[hh])}`)).join(", ")
    }

    function Qb(hh, bh) {
      var Bh;
      const xh = null !== (Bh = bh.vertex) && void 0 !== Bh ? Bh : {};
      if (xh.module && Hb.has(xh.module)) {
        var Vh;
        const Bh = String(null !== (Vh = xh.entryPoint) && void 0 !== Vh ? Vh : "");
        if (Bh.startsWith("vs_packed") && tb.set(hh, Bh), !mb) {
          var kh, Oh, vh, Zh, Rh;
          mb = !0;
          const hh = null !== (kh = bh.depthStencil) && void 0 !== kh ? kh : {},
            xh = null !== (Oh = bh.multisample) && void 0 !== Oh ? Oh : {},
            Vh = String(null !== (vh = hh.depthCompare) && void 0 !== vh ? vh : "");
          Ch(`WebGPU terrain pipeline ${Bh}: depth ${String(null!==(Zh=hh.format)&&void 0!==Zh?Zh:"none")} ${Vh}${Vh.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Rh=xh.count)&&void 0!==Rh?Rh:1)}`)
        }
      }
    }

    function Lb(hh) {
      (0, eh.j)(hh, "setPipeline", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return fb.set(this, Bh[0]), (0, eh.g)(hh, this, Bh)
      }));
      for (const bh of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, eh.j)(hh, bh, (hh => function() {
        const Bh = fb.get(this),
          xh = Bh ? tb.get(Bh) : void 0;
        for (var Vh = arguments.length, kh = new Array(Vh), Oh = 0; Oh < Vh; Oh++) kh[Oh] = arguments[Oh];
        return void 0 !== xh && pb(bh, xh, kh), (0, eh.g)(hh, this, kh)
      }))
    }

    function pb(hh, bh, Bh) {
      var xh;
      (lb.draws++, "draw" === hh || "drawIndexed" === hh) && (lb.faces += Bh[0] * (null !== (xh = Bh[1]) && void 0 !== xh ? xh : 1) / 6);
      if (null !== wb && wb.length < eh.f) {
        const xh = ("draw" === hh ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === hh ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((bh, xh) => {
          const Vh = hh.endsWith("Indirect") ? Bh[1] : Bh[xh];
          return `${bh} ${String(null!==Vh&&void 0!==Vh?Vh:"instances"===bh?1:0)}`
        }));
        wb.push(`  ${bh} ${hh} ${xh.join(" ")}`)
      }
    }

    function db() {
      if (Tb || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Tb = !0, (0, eh.j)(Cb("GPU"), "requestAdapter", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return (0, eh.g)(hh, this, Bh).then((hh => {
          var bh;
          hh ? function(hh) {
            var bh;
            const Bh = null !== (bh = hh.info) && void 0 !== bh ? bh : {};
            Ch(`WebGPU adapter ${["vendor","architecture","device","description"].map((hh=>{var bh;return`${hh} "${String(null!==(bh=Bh[hh])&&void 0!==bh?bh:"")}"`})).join(" ")}${hh.isFallbackAdapter?" (fallback)":""}`), Ch(`WebGPU adapter features ${ib(hh.features)}`), Ch(`WebGPU adapter limits ${Yb(hh.limits,Wb)}`), ih(`WebGPU adapter all limits ${Yb(hh.limits,null)}`)
          }(hh) : Ch(`WebGPU requestAdapter(${JSON.stringify(null!==(bh=Bh[0])&&void 0!==bh?bh:{})}) gave none`);
          return hh
        }))
      })), (0, eh.j)(Cb("GPUAdapter"), "requestDevice", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return (0, eh.g)(hh, this, Bh).then((hh => (function(hh) {
          Ch(`WebGPU device features ${ib(hh.features)}`), Ch(`WebGPU device limits ${Yb(hh.limits,Wb)}`), hh.addEventListener("uncapturederror", (hh => {
            if (Xb.uncaptured < eh.e) {
              var bh, Bh, xh;
              Xb.uncaptured++;
              const Vh = hh.error;
              Ch(`WebGPU uncaptured ${null!==(bh=null===Vh||void 0===Vh||null===(Bh=Vh.constructor)||void 0===Bh?void 0:Bh.name)&&void 0!==bh?bh:"error"}: ${Yh(String(null!==(xh=null===Vh||void 0===Vh?void 0:Vh.message)&&void 0!==xh?xh:""),600)}`)
            }
          }));
          const bh = hh.lost;
          null === bh || void 0 === bh || bh.then((hh => {
            var bh;
            Ch(`WebGPU device lost (${String(hh.reason)}): ${Yh(String(null!==(bh=hh.message)&&void 0!==bh?bh:""),600)}`)
          }))
        }(hh), hh)), (hh => {
          throw Ch(`WebGPU requestDevice failed: ${String(hh)}`), hh
        }))
      }));
      const hh = Cb("GPUDevice");
      (0, eh.j)(hh, "createShaderModule", (hh => function() {
        for (var bh, Bh, xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
        const Oh = (0, eh.g)(hh, this, Vh);
        return function(hh, bh) {
          const Bh = bh.includes("decodeQuad");
          Bh && Hb.add(hh);
          const xh = hh.getCompilationInfo;
          null === xh || void 0 === xh || xh.call(hh).then((hh => {
            if (0 === hh.messages.length && !Bh) return;
            const bh = {};
            for (const Bh of hh.messages) {
              var xh;
              bh[String(Bh.type)] = (null !== (xh = bh[String(Bh.type)]) && void 0 !== xh ? xh : 0) + 1
            }
            const Vh = hh.messages.map((hh => `${String(hh.type)} ${String(hh.lineNum)}:${String(hh.linePos)} ${String(hh.message)}`)).join("\n");
            Xb.compile < eh.e && (Xb.compile++, Ch(`WebGPU ${Bh?"terrain ":""}shader module compiled: ${JSON.stringify(bh)}${Vh?` first: ${Yh(Vh.split("\n")[0],300)}`:""}`)), Vh && ih(`WebGPU shader module messages:\n${Yh(Vh)}`)
          }))
        }(Oh, String(null !== (bh = (null !== (Bh = Vh[0]) && void 0 !== Bh ? Bh : {}).code) && void 0 !== bh ? bh : "")), Oh
      })), (0, eh.j)(hh, "createRenderPipeline", (hh => function() {
        for (var bh, Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
        const kh = (0, eh.g)(hh, this, xh);
        return Qb(kh, null !== (bh = xh[0]) && void 0 !== bh ? bh : {}), kh
      })), (0, eh.j)(hh, "createRenderPipelineAsync", (hh => function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return (0, eh.g)(hh, this, Bh).then((hh => {
          var bh;
          return Qb(hh, null !== (bh = Bh[0]) && void 0 !== bh ? bh : {}), hh
        }), (hh => {
          var bh;
          throw function(hh, bh) {
            var Bh, xh, Vh;
            if (Xb.rejected >= eh.e) return;
            Xb.rejected++;
            const {
              reason: kh,
              message: Oh
            } = null !== bh && void 0 !== bh ? bh : {}, vh = String(null !== (Bh = (null !== (xh = hh.vertex) && void 0 !== xh ? xh : {}).entryPoint) && void 0 !== Bh ? Bh : "");
            Ch(`WebGPU pipeline "${String(null!==(Vh=hh.label)&&void 0!==Vh?Vh:"")}" ${vh} rejected (${String(null!==kh&&void 0!==kh?kh:"no reason")}): ${Yh(String(null!==Oh&&void 0!==Oh?Oh:bh),600)}`)
          }(null !== (bh = Bh[0]) && void 0 !== bh ? bh : {}, hh), hh
        }))
      })), (0, eh.j)(Cb("GPUCanvasContext"), "configure", (hh => function() {
        for (var bh, Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
        const kh = null !== (bh = xh[0]) && void 0 !== bh ? bh : {};
        var Oh, vh;
        Kb++ < 3 && Ch(`WebGPU canvas ${String(kh.format)} ${String(null!==(Oh=kh.colorSpace)&&void 0!==Oh?Oh:"srgb")} alpha ${String(null!==(vh=kh.alphaMode)&&void 0!==vh?vh:"opaque")}`);
        return (0, eh.g)(hh, this, xh)
      })), Lb(Cb("GPURenderPassEncoder")), Lb(Cb("GPURenderBundleEncoder"))
    }
    const Ib = 1e4,
      Jb = 6e4,
      Sb = 5e3,
      ab = 3e3,
      Nb = 100;
    let gb = null,
      Fb = !1,
      sb = {
        ...nb.d
      },
      qb = !1,
      zb = null,
      cb = 0,
      Db = () => {};
    const jb = new Promise((hh => {
      Db = hh
    }));

    function eb() {
      var hh;
      Fb || (Fb = !0, sb = Object.assign(window.bloxdRenderDebug ??= {
        ...nb.d
      }, {
        faceCull: "0" === (0, kh.i)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (hh = (0, kh.i)("adrenoProbe")) && void 0 !== hh ? hh : ""
      }), Ch("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Gh || "undefined" === typeof window || (Gh = !0, "undefined" !== typeof WebGL2RenderingContext && xb(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && xb(WebGLRenderingContext.prototype, !1)), db(), (0, kh.b)("renderProbe", (() => {
        Ab("console")
      })), rb(), setInterval(Eb, Sb))
    }

    function Gb(hh) {
      var bh, Bh;
      eb(), gb = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.backend) && void 0 !== bh ? bh : null;
      const xh = `, renderer param ${null!==(Bh=(0,kh.i)("renderer"))&&void 0!==Bh?Bh:"none"}, faceCull ${"0"===sb.faceCull?"off (whole parts)":"on"}, adrenoProbe ${sb.adrenoProbe||"none"}`;
      Ch(`${(0,ob.e)(hh)}${null===hh?"":xh}`)
    }

    function yb() {
      const hh = performance.now(),
        bh = Pb(jb, Ib, Jb).then((bh => Ab(`${Math.round((performance.now()-hh)/1e3)} s after playable${bh?"":", no terrain drawn yet"}`)));
      (0, Vh.e)(Ch, (async () => {
        await bh, await zb
      }))
    }
    async function Pb(hh, bh, Bh) {
      const Vh = (0, xh.e)(Bh).then((() => !1));
      return await (0, xh.e)(bh), Promise.race([hh.then((() => !0)), Vh])
    }

    function rb() {
      requestAnimationFrame((() => {
        cb++, rb()
      }))
    }

    function Ub() {
      var hh, bh, Bh;
      if (qb) return;
      (qb = !0, Ch(`renderer caps ${null!==(hh=sb.caps)&&void 0!==hh?hh:"(not noted)"}; terrain fetch ${null!==(bh=sb.fetch)&&void 0!==bh?bh:"(not noted)"}`), sb.adrenoProbe) && Ch(`adrenoProbe ${sb.adrenoProbe} asked; in force (storage fetch only): ${null!==(Bh=sb.probe)&&void 0!==Bh?Bh:"(not noted)"}`);
      const xh = Kh.H.context;
      if (xh) {
        for (const hh of function(hh) {
            var bh;
            const Bh = [],
              xh = hh.getExtension("WEBGL_debug_renderer_info"),
              Vh = xh ? hh.getParameter(xh.UNMASKED_VENDOR_WEBGL) : "(masked)",
              kh = xh ? hh.getParameter(xh.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Bh.push(`GL ${String(hh.getParameter(hh.VERSION))} | ${String(hh.getParameter(hh.SHADING_LANGUAGE_VERSION))} | ${String(hh.getParameter(hh.VENDOR))} / ${String(hh.getParameter(hh.RENDERER))}`), Bh.push(`GL unmasked ${Vh} / ${kh}`);
            const Oh = [
              ["MAX_TEXTURE_SIZE", hh.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", hh.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", hh.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", hh.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", hh.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", hh.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", hh.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in hh && Oh.push(["MAX_UNIFORM_BLOCK_SIZE", hh.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", hh.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", hh.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", hh.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Bh.push(`GL limits ${Oh.map((bh=>{let[Bh,xh]=bh;return`${Bh} ${String(hh.getParameter(xh))}`})).join(", ")}`);
            const vh = (bh, Bh) => {
              const xh = hh.getShaderPrecisionFormat(bh, hh.HIGH_FLOAT),
                Vh = hh.getShaderPrecisionFormat(bh, hh.HIGH_INT);
              return `${Bh} highp float ${xh?`${xh.rangeMin}/${xh.rangeMax}/${xh.precision}`:"?"} int ${Vh?`${Vh.rangeMin}/${Vh.rangeMax}/${Vh.precision}`:"?"}`
            };
            Bh.push(`GL precision ${vh(hh.VERTEX_SHADER,"VS")}, ${vh(hh.FRAGMENT_SHADER,"FS")}`);
            const Zh = hh.getContextAttributes();
            return Bh.push(`GL context ${JSON.stringify(Zh)} drawingBuffer ${hh.drawingBufferWidth}x${hh.drawingBufferHeight}${"drawingBufferFormat"in hh?` format 0x${Number(hh.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in hh?` ${String(hh.drawingBufferColorSpace)}`:""}`), Bh.push(`GL extensions ${(null!==(bh=hh.getSupportedExtensions())&&void 0!==bh?bh:[]).join(" ")}`), Bh
          }(xh)) Ch(hh);
        ! function() {
          if (!Kh.H.context) return;
          let hh = 0,
            bh = 0;
          for (const [Bh, xh] of Kh.K) !xh.gl.isContextLost() && xh.gl.isProgram(Bh) && (bh++, Ob(xh.gl, Bh, xh), null !== xh.terrain && hh++);
          Ch(`programs: ${bh} live of ${Kh.K.length} linked, ${hh} packed terrain; CPU page copies ${Math.round(Kh.H.shadowBytes/1048576)} MiB (${Kh.H.uncopied} over budget)`)
        }()
      }
    }

    function Ab(hh) {
      return zb ??= async function(hh) {
        Ub(), "webgpu" === gb ? (Mb(), "1" === sb.slotCheck && Ch("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), sb.slotCheck = "1", await
          function(hh) {
            if (null !== wb) return Promise.resolve();
            const bh = [];
            return wb = bh, new Promise((Bh => {
              setTimeout((() => {
                wb = null, Ch(`WebGPU draw ranges (${hh}): ${bh.length} terrain draws recorded in a second (first ${eh.f}; bundles replay without new ones)`);
                for (const hh of bh) Ch(hh);
                Bh()
              }), 1e3)
            }))
          }(hh), await async function() {
            if (await (0, nb.g)(sb, "slotCheck", ["1"], ab, Nb), "1" === sb.slotCheck) return void Ch(`slot check: no answer in ${ab} ms (only the storage fetch has one; a later answer logs on its own)`);
            Mb()
          }()) : await jh(hh);
        Ch(`check (${hh}) done: bloxdDebug.save() downloads it all`)
      }(hh).catch((bh => {
        Ch(`check (${hh}) failed: ${String(bh)}`)
      })).finally((() => {
        zb = null
      })), zb
    }

    function Mb() {
      void 0 !== sb.slotCheck && "1" !== sb.slotCheck && (Ch(sb.slotCheck), delete sb.slotCheck)
    }

    function Eb() {
      const hh = hh => cb ? (hh / cb).toFixed(1) : "0",
        bh = function() {
          const hh = lb;
          return lb = {
            draws: 0,
            faces: 0
          }, hh
        }(),
        Bh = function() {
          const hh = Ah;
          return Ah = {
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
          }, hh
        }(),
        xh = function() {
          const hh = Mh;
          return Mh = {
            buffer: 0,
            texture: 0
          }, hh
        }();
      Mb(), ("webgpu" === gb ? bh.draws : Bh.inst.draws + Bh.tex.draws) > 0 && Db();
      const Vh = "webgpu" === gb ? [`terrain ${hh(bh.draws)} draws ${hh(bh.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((hh => Bh[hh].draws > 0)).map((bh => `${bh} ${hh(Bh[bh].draws)} draws ${hh(Bh[bh].faces)} faces a frame`));
      Ch(`${cb} frames: ${Vh.join(", ")||"no draws"}; uploaded ${Math.round(xh.buffer/1024)} KiB to buffers, ${Math.round(xh.texture/1024)} KiB to data textures`), cb = 0
    }
  },
  8114: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Oh,
      C: () => Hh,
      D: () => wh,
      H: () => lh,
      I: () => Yh,
      K: () => Kh,
      M: () => kh,
      Q: () => Xh,
      S: () => mh,
      c: () => Zh,
      g: () => Rh,
      h: () => nh,
      j: () => xh,
      m: () => th,
      o: () => vh,
      p: () => oh,
      s: () => Wh,
      t: () => Vh,
      w: () => Th,
      y: () => fh
    });
    const xh = {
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
      Vh = "_vs2fs_location0";

    function kh(hh) {
      return hh.replace(`\nvec3 ${Vh} = vec3(0);\n`, `\nout vec3 ${Vh};\n`)
    }
    const Oh = 0,
      vh = 4,
      Zh = 6,
      Rh = [0, 1, 2, 0, 2, 3],
      nh = 2048,
      oh = 4,
      Wh = 256,
      Th = 64,
      Hh = 268435456,
      th = 65536,
      fh = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Xh(hh) {
      return null === hh.name ? `#${hh.id}` : `#${hh.id} ${hh.name}`
    }
    const Kh = [],
      mh = new WeakMap,
      wh = new WeakMap,
      lh = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Ch = 1;
    const ih = new WeakMap;

    function Yh(hh) {
      if (null === hh) return 0;
      let bh = ih.get(hh);
      return void 0 === bh && (bh = Ch++, ih.set(hh, bh)), bh
    }
  },
  8122: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      f: () => kh,
      g: () => Oh,
      j: () => vh
    });
    var xh = Bh(8124);
    const Vh = 20,
      kh = 24,
      Oh = Reflect.apply;

    function vh(hh, bh, Bh) {
      if (!hh) return;
      const Vh = hh[bh];
      if ("function" === typeof Vh) {
        const kh = Bh(Vh);
        hh[bh] = kh, (0, xh.i)(kh, Vh)
      }
    }
  },
  8126: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(6377);

    function Vh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, xh.f)();
      if (null === hh) return "backend: none picked (no renderer build)";
      const Vh = hh.adapter ? `${hh.adapter.vendor}/${hh.adapter.architecture}` : "none",
        kh = null !== (bh = hh.featureLevel) && void 0 !== bh ? bh : hh.adapter ? "core" : "none",
        Oh = null === Bh ? "" : `, android_compat_webgpu_v1 ${Bh}`;
      return `backend ${hh.backend}: reason ${hh.reason}, source ${hh.source}, adapter ${Vh}, featureLevel ${kh}${Oh}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);