export const id = 67;
export const ids = [67];
export const modules = {
  8316: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK
    });
    var pK = iK(26),
      aK = iK(29),
      AK = iK(1610),
      XK = iK(2373);
    const VK = 3e4,
      rK = 1e3;

    function QK() {
      return "visible" === document.visibilityState && "inGame" === pK.e.get("gameState") && (0, AK.z)()
    }

    function WK(KK, wK) {
      (0, XK.r)() || function(KK, wK, iK) {
        let pK = 0;
        const aK = setInterval((() => {
          wK() && (pK += rK, pK >= KK && (clearInterval(aK), iK()))
        }), rK)
      }(VK, QK, (() => {
        wK().then((() => {
          KK(`saved for the player after ${VK/1e3} s of play`), (0, XK.E)(), aK.m.OU("chat", {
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
  8313: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      installRenderDebug: () => Sw,
      renderDebugPlayable: () => Tw,
      startRenderDebug: () => mw,
      waitForDraw: () => Gw
    });
    var pK = iK(2434),
      aK = iK(8316),
      AK = iK(2373);
    const XK = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function VK(KK) {
      return 7 & KK
    }

    function rK(KK) {
      return KK >>> 11 & 1
    }

    function QK(KK) {
      return [1 + (KK >>> 18 & 63), 1 + (KK >>> 24 & 63)]
    }
    const WK = 9 / 16,
      UK = 7 / 16,
      vK = 9 / 16;

    function sK(KK, wK) {
      const [iK, , pK] = KK, aK = VK(pK), AK = function(KK, wK, iK) {
        return wK + (1 === (22 >>> KK & 1) ? 4 - iK : iK) & 3
      }(aK, rK(pK), wK), XK = aK >>> 1, [sK, jK] = QK(iK), tK = 1 === AK || 2 === AK ? sK : 0, RK = AK >= 2 ? jK : 0, cK = [63 & iK, iK >>> 6 & 63, iK >>> 12 & 63], PK = [...cK];
      return PK[2 === XK ? 0 : 2] += tK, PK[1 === XK ? 0 : 1] += RK, PK[1] += function(KK, wK, iK) {
          if (KK >>> 21 & 1) return 0;
          const pK = wK >>> 1 !== 1;
          return (pK ? iK >= 2 : 2 === wK) ? -(KK >>> 12 & 15) / 16 : pK ? (KK >>> 24 & 15) / 16 : 0
        }(pK, aK, AK),
        function(KK, wK, iK, pK) {
          if (0 === (KK >>> 21 & 1)) return;
          const aK = KK >>> 25 & 15;
          if (0 !== aK) {
            const AK = 3 === (KK >>> 22 & 3),
              XK = AK ? (3 + 2 * (3 & aK)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & aK],
              VK = AK ? (5 + 2 * (aK >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][aK >>> 2],
              rK = (KK >>> 22 & 1 ? wK >>> 1 === 2 : 1 === (KK >>> 24 & 1)) ? 0 : 2;
            pK[rK] = iK[rK] + (pK[rK] > iK[rK] ? VK : XK)
          }
          if (KK >>> 22 & 1) pK[wK >>> 1] += 0 === (1 & wK) ? WK : -WK;
          else if (KK >>> 23 & 1) {
            const wK = KK >>> 24 & 1 ? 2 : 0;
            pK[wK] = iK[wK] + (pK[wK] > iK[wK] ? vK : UK)
          }
        }(pK, aK, cK, PK), PK
    }

    function jK(KK) {
      const wK = Math.max(...QK(KK[0]));
      return 1 === wK ? "1" : wK <= 4 ? "2-4" : wK <= 16 ? "5-16" : "17-64"
    }
    const tK = 16;

    function RK(KK) {
      let wK = 2166136261;
      for (let iK = 0; iK < KK.length; iK++) wK = Math.imul(wK ^ KK[iK], 16777619);
      return wK >>> 0
    }

    function cK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const pK = Math.max(0, wK - iK),
        aK = Math.min(KK.length, wK + iK),
        AK = [];
      for (let XK = pK; XK < aK; XK++) {
        const iK = KK[XK].toString(16).padStart(2, "0");
        AK.push(XK === wK ? `[${iK}]` : iK)
      }
      return AK.join(" ")
    }
    var PK = iK(8323);
    class uK {
      constructor(KK, wK) {
        this.print = KK, this.now = wK, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.fU = [], this.dropped = 0
      }
      line(KK) {
        const wK = this.now();
        if (wK - this.second >= 1e3 && (this.second = wK, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(KK);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${KK} (the last line here: the rest go to bloxdDebug.save())` : KK)
      }
      keep(KK) {
        this.sections++, this.store(KK)
      }
      store(KK) {
        this.fU.push(`${new Date(Date.now()).toISOString()} ${KK}`), this.fU.length > 2e4 && (this.fU.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.fU].join("\n")
      }
    }
    let YK = null;

    function qK() {
      if (null === YK) {
        const KK = new uK((KK => {
          (0, AK.l)("render", KK)
        }), (() => performance.now()));
        (0, AK.h)("render", (() => KK.dump())), YK = KK
      }
      return YK
    }

    function gK(KK) {
      qK().line(KK)
    }

    function IK(KK) {
      qK().keep(KK)
    }

    function LK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return KK.length <= wK ? KK : `${KK.slice(0,wK)}... (${KK.length-wK} more characters)`
    }

    function HK(KK, wK, iK, pK, aK, AK) {
      const XK = PK.P.pendingCheck;
      if (null === XK) return;
      const VK = "undefined" !== typeof WebGL2RenderingContext && KK instanceof WebGL2RenderingContext,
        rK = {
          gl: KK,
          program: iK,
          call: pK,
          bv: aK,
          instances: AK,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (XK.draws.push(rK), VK) try {
        const pK = function(KK) {
          const wK = [],
            iK = new Map,
            pK = Math.min(16, KK.getParameter(PK.f.MAX_VERTEX_ATTRIBS));
          for (let aK = 0; aK < pK; aK++) {
            if (!KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const pK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              AK = KK.getVertexAttribOffset(aK, PK.f.VERTEX_ATTRIB_ARRAY_POINTER),
              XK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_STRIDE),
              VK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_SIZE),
              rK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_TYPE),
              QK = "VERTEX_ATTRIB_ARRAY_INTEGER" in KK && KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_INTEGER),
              WK = "VERTEX_ATTRIB_ARRAY_DIVISOR" in KK ? KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            iK.set(aK, {
              buffer: pK,
              offset: AK,
              stride: XK
            }), wK.push(`@${aK} buf#${(0,PK.Q)(pK)} +${AK} stride ${XK} ${VK}x0x${rK.toString(16)}${QK?" int":""} div ${WK}`)
          }
          return {
            lines: wK,
            byLocation: iK
          }
        }(KK);
        if (rK.attributes = pK.lines, "inst" === iK.terrain) {
          const {
            group: aK,
            chunk: VK
          } = function(KK, wK, iK) {
            const pK = wK.get(PK.b),
              aK = KK.getVertexAttrib(PK.b, PK.f.CURRENT_VERTEX_ATTRIB),
              AK = pK ? `+${pK.offset}` : aK ? Array.from(aK).slice(0, 3).join(",") : "?";
            let XK = iK.groups.get(AK);
            return void 0 === XK && (XK = iK.groups.size, iK.groups.set(AK, XK)), {
              group: XK,
              chunk: AK
            }
          }(KK, pK.byLocation, XK);
          rK.group = aK, rK.chunk = VK;
          for (const KK of [PK.J, PK.n]) {
            var QK;
            const wK = null === (QK = pK.byLocation.get(KK)) || void 0 === QK ? void 0 : QK.buffer;
            wK && rK.pages.push({
              kind: "buf",
              buffer: wK
            })
          }! function(KK, wK, iK, pK, aK, AK, XK) {
            const VK = pK.get(PK.J),
              rK = XK.parts.get(AK);
            if (void 0 === rK && XK.parts.size >= PK.r) return;
            const QK = Math.min(aK, PK.D, PK.v - (null !== rK && void 0 !== rK ? rK : 0));
            if (null === VK || void 0 === VK || !VK.buffer || QK <= 0) return;
            const WK = hK(KK, wK, iK);
            if (!WK) return;
            const UK = VK.stride || 12,
              vK = JK(KK, VK.buffer, VK.offset, (QK - 1) * UK + 12),
              sK = new DataView(vK.buffer),
              jK = function(KK, wK) {
                const iK = function(KK) {
                    const wK = dK.get(KK);
                    if (void 0 !== wK && (null === wK || KK.isProgram(wK))) return wK;
                    PK.P.inProbe = !0;
                    let iK = null;
                    try {
                      iK = NK(KK, MK, OK, "fed", "the record feed")
                    } finally {
                      PK.P.inProbe = !1
                    }
                    return dK.set(KK, iK), iK
                  }(KK),
                  pK = iK ? DK(KK, iK, wK, (() => {
                    KK.drawArraysInstanced(PK.f.POINTS, 0, 1, wK)
                  }), "decode probe input (the record feed)") : null;
                return pK ? new Uint32Array(pK.buffer) : null
              }(KK, QK);
            jK || XK.fed.failed++;
            const tK = DK(KK, WK, 4 * QK, (() => {
              KK.drawArraysInstanced(PK.f.POINTS, 0, 4, QK)
            }));
            if (!tK) return;
            XK.parts.set(AK, (null !== rK && void 0 !== rK ? rK : 0) + QK);
            for (let RK = 0; RK < QK; RK++) {
              const KK = RK * UK,
                wK = [sK.getUint32(KK, !0), sK.getUint32(KK + 4, !0), sK.getUint32(KK + 8, !0)],
                iK = jK ? [jK[3 * RK], jK[3 * RK + 1], jK[3 * RK + 2]] : wK;
              jK && (XK.fed.records++, iK.some(((KK, iK) => KK !== wK[iK])) && (XK.fed.differing++, XK.fed.first.length < 8 && XK.fed.first.push(`part ${AK} instance ${RK}: fed ${iK.map(ZK).join(" ")} buffer ${wK.map(ZK).join(" ")}`)));
              for (let pK = 0; pK < 4; pK++) {
                const KK = 3 * (4 * RK + pK);
                XK.vertices.push({
                  record: iK,
                  slot: pK,
                  group: AK,
                  gpu: [tK[KK], tK[KK + 1], tK[KK + 2]]
                })
              }
            }
          }(KK, wK, iK, pK.byLocation, AK, aK, XK)
        } else {
          const pK = fK(KK, wK, 16),
            AK = fK(KK, wK, 8);
          for (const KK of [pK, AK]) KK && rK.pages.push({
            kind: "tex",
            texture: KK
          });
          pK && function(KK, wK, iK, pK, aK, AK) {
            if (AK.parts.size >= PK.r) return;
            const XK = hK(KK, wK, iK);
            if (!XK) return;
            let VK = 6 * PK.v;
            const rK = [];
            for (const [sK, jK] of aK) {
              const KK = Math.min(jK, VK, Math.max(6, 6 * Math.floor(PK.v / aK.length)));
              KK > 0 && (rK.push([sK, KK]), VK -= KK)
            }
            const QK = rK.reduce(((KK, wK) => {
                let [, iK] = wK;
                return KK + iK
              }), 0),
              WK = DK(KK, XK, QK, (() => {
                for (const [wK, iK] of rK) KK.drawArrays(PK.f.POINTS, wK, iK)
              }));
            if (!WK) return;
            let UK = 0;
            for (const [sK, jK] of rK) {
              const wK = Math.floor(sK / 6),
                iK = Math.floor((sK + jK - 1) / 6) - wK + 1,
                aK = eK(KK, pK, PK.e, wK, iK);
              for (let KK = sK; KK < sK + jK; KK++, UK++) {
                var vK;
                const iK = 4 * (Math.floor(KK / 6) - wK),
                  pK = [aK[iK], aK[iK + 1], aK[iK + 2]];
                AK.parts.set(aK[iK + 3], (null !== (vK = AK.parts.get(aK[iK + 3])) && void 0 !== vK ? vK : 0) + (KK % 6 === 0 ? 1 : 0)), AK.vertices.push({
                  record: pK,
                  slot: PK.d[KK % 6],
                  group: aK[iK + 3],
                  gpu: [WK[3 * UK], WK[3 * UK + 1], WK[3 * UK + 2]]
                })
              }
            }
          }(KK, wK, iK, pK, aK, XK)
        }
      } catch (WK) {
        gK(`decode probe failed on program ${(0,PK.W)(iK)}: ${String(WK)}`)
      }
    }

    function hK(KK, wK, iK) {
      if (void 0 !== iK.probe) return iK.probe && bK(KK, wK, iK.probe), iK.probe;
      iK.probe = null, PK.P.inProbe = !0;
      try {
        iK.probe = function(KK, wK) {
          return NK(KK, (0, PK.V)(wK.vertex), wK.fragment, PK.z, `program ${(0,PK.W)(wK)}'s twin`)
        }(KK, iK)
      } finally {
        PK.P.inProbe = !1
      }
      return iK.probe && bK(KK, wK, iK.probe), iK.probe
    }

    function NK(KK, wK, iK, pK, aK) {
      const AK = [KK.createShader(PK.f.VERTEX_SHADER), KK.createShader(PK.f.FRAGMENT_SHADER)],
        XK = KK.createProgram();
      if (!XK || !AK[0] || !AK[1]) return null;
      KK.shaderSource(AK[0], wK), KK.shaderSource(AK[1], iK);
      for (const rK of AK) KK.compileShader(rK), KK.attachShader(XK, rK);
      KK.transformFeedbackVaryings(XK, [pK], PK.f.INTERLEAVED_ATTRIBS), KK.linkProgram(XK);
      for (const rK of AK) KK.deleteShader(rK);
      var VK;
      return KK.getProgramParameter(XK, PK.f.LINK_STATUS) ? XK : (gK(`decode probe: ${aK} failed to link: ${LK(null!==(VK=KK.getProgramInfoLog(XK))&&void 0!==VK?VK:"",300)}`), KK.deleteProgram(XK), null)
    }

    function bK(KK, wK, iK) {
      const pK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORM_BLOCKS);
      for (let VK = 0; VK < pK; VK++) {
        const pK = KK.getActiveUniformBlockName(wK, VK),
          aK = null === pK ? PK.f.INVALID_INDEX : KK.getUniformBlockIndex(iK, pK);
        aK !== PK.f.INVALID_INDEX && KK.uniformBlockBinding(iK, aK, KK.getActiveUniformBlockParameter(wK, VK, PK.f.UNIFORM_BLOCK_BINDING))
      }
      const aK = KK.getParameter(PK.f.CURRENT_PROGRAM);
      KK.useProgram(iK);
      const AK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORMS),
        XK = KK.getActiveUniforms(wK, [...Array(AK).keys()], PK.f.UNIFORM_BLOCK_INDEX);
      for (let VK = 0; VK < AK; VK++) {
        const pK = KK.getActiveUniform(wK, VK);
        if (!pK || -1 !== XK[VK]) continue;
        const aK = pK.name.replace(/\[0\]$/, "");
        for (let AK = 0; AK < pK.size; AK++) {
          const XK = pK.size > 1 ? `${aK}[${AK}]` : pK.name,
            VK = KK.getUniformLocation(wK, XK),
            rK = KK.getUniformLocation(iK, XK);
          VK && rK && CK(KK, rK, pK.type, KK.getUniform(wK, VK))
        }
      }
      KK.useProgram(aK)
    }

    function CK(KK, wK, iK, pK) {
      const aK = ArrayBuffer.isView(pK) ? Array.from(pK) : [Number(pK)];
      switch (iK) {
        case PK.f.FLOAT:
          return void KK.uniform1f(wK, aK[0]);
        case PK.f.FLOAT_VEC2:
          return void KK.uniform2fv(wK, aK);
        case PK.f.FLOAT_VEC3:
          return void KK.uniform3fv(wK, aK);
        case PK.f.FLOAT_VEC4:
          return void KK.uniform4fv(wK, aK);
        case PK.f.FLOAT_MAT3:
          return void KK.uniformMatrix3fv(wK, !1, aK);
        case PK.f.FLOAT_MAT4:
          return void KK.uniformMatrix4fv(wK, !1, aK);
        case PK.f.UNSIGNED_INT:
          return void KK.uniform1ui(wK, aK[0]);
        case PK.f.UNSIGNED_INT_VEC2:
          return void KK.uniform2uiv(wK, aK);
        case PK.f.UNSIGNED_INT_VEC3:
          return void KK.uniform3uiv(wK, aK);
        case PK.f.UNSIGNED_INT_VEC4:
          return void KK.uniform4uiv(wK, aK);
        case PK.f.INT_VEC2:
          return void KK.uniform2iv(wK, aK);
        case PK.f.INT_VEC3:
          return void KK.uniform3iv(wK, aK);
        case PK.f.INT_VEC4:
          return void KK.uniform4iv(wK, aK);
        default:
          KK.uniform1i(wK, aK[0])
      }
    }

    function DK(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const AK = KK.getParameter(PK.f.CURRENT_PROGRAM),
        XK = KK.getParameter(PK.f.TRANSFORM_FEEDBACK_BINDING),
        VK = KK.getParameter(PK.f.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        rK = KK.getParameter(PK.f.COPY_READ_BUFFER_BINDING),
        QK = KK.isEnabled(PK.f.RASTERIZER_DISCARD),
        WK = KK.createTransformFeedback(),
        UK = KK.createBuffer();
      PK.P.inProbe = !0;
      try {
        const AK = KK.getError();
        AK !== PK.f.NO_ERROR && gK(`GL error 0x${AK.toString(16)} pending before the decode probe (the renderer's)`), KK.useProgram(wK), KK.bindTransformFeedback(PK.f.TRANSFORM_FEEDBACK, WK), KK.bindBuffer(PK.f.TRANSFORM_FEEDBACK_BUFFER, UK), KK.bufferData(PK.f.TRANSFORM_FEEDBACK_BUFFER, 12 * iK, PK.f.STREAM_READ), KK.bindBufferBase(PK.f.TRANSFORM_FEEDBACK_BUFFER, 0, UK), KK.enable(PK.f.RASTERIZER_DISCARD), KK.beginTransformFeedback(PK.f.POINTS), pK(), KK.endTransformFeedback(), KK.bindBufferBase(PK.f.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const XK = KK.getError();
        if (XK !== PK.f.NO_ERROR) return gK(`${aK}: GL error 0x${XK.toString(16)} on the feedback draw`), null;
        const VK = new Float32Array(3 * iK);
        return KK.bindBuffer(PK.f.COPY_READ_BUFFER, UK), KK.getBufferSubData(PK.f.COPY_READ_BUFFER, 0, VK), VK
      } finally {
        QK || KK.disable(PK.f.RASTERIZER_DISCARD), KK.bindTransformFeedback(PK.f.TRANSFORM_FEEDBACK, XK), KK.bindBuffer(PK.f.TRANSFORM_FEEDBACK_BUFFER, VK), KK.bindBuffer(PK.f.COPY_READ_BUFFER, rK), KK.deleteTransformFeedback(WK), KK.deleteBuffer(UK), KK.useProgram(AK), PK.P.inProbe = !1
      }
    }

    function JK(KK, wK, iK, pK) {
      const aK = KK.getParameter(PK.f.COPY_READ_BUFFER_BINDING),
        AK = new Uint8Array(pK);
      return KK.bindBuffer(PK.f.COPY_READ_BUFFER, wK), KK.getBufferSubData(PK.f.COPY_READ_BUFFER, iK, AK), KK.bindBuffer(PK.f.COPY_READ_BUFFER, aK), AK
    }
    const MK = `#version 300 es\nlayout(location = ${PK.J}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      OK = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      dK = new WeakMap;

    function fK(KK, wK, iK) {
      const pK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORMS),
        aK = KK.getParameter(PK.f.ACTIVE_TEXTURE);
      try {
        for (let aK = 0; aK < pK; aK++) {
          const pK = KK.getActiveUniform(wK, aK);
          if ((null === pK || void 0 === pK ? void 0 : pK.type) !== PK.f.UNSIGNED_INT_SAMPLER_2D) continue;
          const AK = KK.getUniformLocation(wK, pK.name),
            XK = AK ? KK.getUniform(wK, AK) : -1;
          if (XK < 0) continue;
          KK.activeTexture(PK.f.TEXTURE0 + XK);
          const VK = KK.getParameter(PK.f.TEXTURE_BINDING_2D);
          if (VK && PK.M.get(VK) === iK) return VK
        }
        return null
      } finally {
        KK.activeTexture(aK)
      }
    }

    function eK(KK, wK, iK, pK, aK) {
      const AK = new Uint32Array(4 * aK),
        XK = KK.getParameter(PK.f.READ_FRAMEBUFFER_BINDING),
        VK = KK.createFramebuffer();
      KK.bindFramebuffer(PK.f.READ_FRAMEBUFFER, VK), KK.framebufferTexture2D(PK.f.READ_FRAMEBUFFER, PK.f.COLOR_ATTACHMENT0, PK.f.TEXTURE_2D, wK, 0);
      try {
        let wK = 0;
        for (; wK < aK;) {
          const XK = pK + wK,
            VK = XK % iK,
            rK = Math.min(aK - wK, iK - VK);
          KK.readPixels(VK, Math.floor(XK / iK), rK, 1, PK.f.RGBA_INTEGER, PK.f.UNSIGNED_INT, AK.subarray(4 * wK, 4 * (wK + rK))), wK += rK
        }
      } finally {
        KK.bindFramebuffer(PK.f.READ_FRAMEBUFFER, XK), KK.deleteFramebuffer(VK)
      }
      return AK
    }

    function oK(KK, wK, iK) {
      let pK = 0,
        aK = 0;
      for (let rK = 0; rK < wK.bytes.length; rK += PK.j) {
        pK++;
        const KK = Math.min(rK + PK.j, wK.bytes.length);
        RK(wK.bytes.subarray(rK, KK)) !== RK(iK.subarray(rK, KK)) && aK++
      }
      const AK = `${KK} ${wK.bytes.length} B cpu ${RK(wK.bytes).toString(16)} gpu ${RK(iK).toString(16)}, ${aK}/${pK} blocks differ${wK.missed?`, ${wK.missed} GPU-side writes uncopied`:""}`;
      if (0 === aK) return AK;
      const {
        count: XK,
        offsets: VK
      } = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const pK = Math.min(KK.length, wK.length);
        let aK = Math.abs(KK.length - wK.length);
        const AK = [];
        for (let XK = 0; XK < pK; XK++) KK[XK] !== wK[XK] && (aK++, AK.length < iK && AK.push(XK));
        return {
          count: aK,
          offsets: AK
        }
      }(wK.bytes, iK);
      return IK([`${AK}: ${XK} bytes differ`, ...VK.map((KK => `  +${KK}: cpu ${cK(wK.bytes,KK)} | gpu ${cK(iK,KK)}`))].join("\n")), `${AK}: ${XK} bytes differ, first at ${VK.join(", ")} (context in the saved file)`
    }

    function FK(KK) {
      if (0 === KK.vertices.length) return void gK(`decode probe (${KK.reason}): no terrain draw probed (${KK.draws.length} seen)`);
      const wK = function(KK) {
          const wK = new Map;
          for (const pK of KK) {
            const KK = wK.get(pK.group);
            KK ? KK.push(pK) : wK.set(pK.group, [pK])
          }
          const iK = {
            vertices: KK.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [pK, aK] of wK) {
            const KK = new Map,
              wK = aK.map((wK => {
                const iK = sK(wK.record, wK.slot),
                  pK = [wK.gpu[0] - iK[0], wK.gpu[1] - iK[1], wK.gpu[2] - iK[2]],
                  aK = pK.map((KK => Math.round(64 * KK))).join(","),
                  AK = KK.get(aK);
                return AK ? AK.count++ : KK.set(aK, {
                  count: 1,
                  offset: pK
                }), iK
              }));
            let AK = [0, 0, 0],
              XK = 0;
            for (const iK of KK.values()) iK.count > XK && (XK = iK.count, AK = iK.offset);
            iK.translations.set(pK, AK), aK.forEach(((KK, pK) => {
              var aK;
              const XK = [wK[pK][0] + AK[0], wK[pK][1] + AK[1], wK[pK][2] + AK[2]];
              if (XK.every(((wK, iK) => {
                  return pK = KK.gpu[iK], aK = wK, Math.abs(pK - aK) <= Math.max(.001, 1e-6 * Math.abs(aK));
                  var pK, aK
                }))) return;
              iK.mismatches++, iK.byDirection[VK(KK.record[2])]++, iK.byDiagonal[rK(KK.record[2])]++;
              const QK = jK(KK.record);
              iK.byBand[QK] = (null !== (aK = iK.byBand[QK]) && void 0 !== aK ? aK : 0) + 1, iK.first.length < tK && iK.first.push({
                ...KK,
                expected: XK
              })
            }))
          }
          return iK
        }(KK.vertices),
        iK = wK.byDirection.map(((KK, wK) => KK ? `${XK[wK]} ${KK}` : "")).filter(Boolean).join(" "),
        pK = Object.entries(wK.byBand).map((KK => {
          let [wK, iK] = KK;
          return `${wK}: ${iK}`
        })).join(" ");
      if (gK(`decode probe (${KK.reason}): ${wK.mismatches}/${wK.vertices} vertices differ from the CPU decode over ${KK.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (wK.mismatches ? ` by direction [${iK}] diagonal [0: ${wK.byDiagonal[0]} 1: ${wK.byDiagonal[1]}] extent [${pK}]` : "")), KK.fed.records > 0 || KK.fed.failed > 0) {
        gK(`decode probe input: ${KK.fed.differing}/${KK.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (KK.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (KK.fed.failed ? `; the feed failed on ${KK.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const wK of KK.fed.first) gK(`  ${wK}`)
      }
      for (const aK of wK.first) {
        const [KK, wK, iK] = aK.record;
        gK(`  mismatch part ${aK.group} r0 ${KK.toString(16)} r1 ${wK.toString(16)} r2 ${iK.toString(16)} slot ${aK.slot} (${XK[VK(iK)]}): expected ${aK.expected.map(xK).join(",")} gpu ${aK.gpu.map(xK).join(",")}`)
      }
      IK(`decode probe translations: ${[...wK.translations].map((KK=>{let[wK,iK]=KK;return`${wK}: ${iK.map(xK).join(",")}`})).join("; ")}`)
    }

    function ZK(KK) {
      return KK.toString(16)
    }

    function xK(KK) {
      return Number.isInteger(KK) ? String(KK) : KK.toFixed(3)
    }

    function yK(KK) {
      return null !== PK.P.pendingCheck ? Promise.resolve() : new Promise((wK => {
        let iK = !1;
        const pK = {
          reason: KK,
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
        PK.P.pendingCheck = pK;
        const aK = () => {
            PK.P.pendingCheck = null;
            try {
              ! function(KK) {
                gK(`draw ranges (${KK.reason}): ${KK.terrainDraws} terrain draws in the frame, the first ${KK.draws.length} here`);
                for (const wK of KK.draws) {
                  const KK = wK.bv.slice(0, 8).map((KK => {
                      let [wK, iK] = KK;
                      return `${wK}+${iK}`
                    })).join(" "),
                    iK = wK.bv.length > 8 ? ` (+${wK.bv.length-8} ranges)` : "";
                  gK(`  ${(0,PK.W)(wK.program)} ${wK.program.terrain} ${wK.call} ${KK}${iK} x${wK.instances}${wK.group>=0?` part ${wK.group} chunk ${wK.chunk}`:""} | ${wK.attributes.join(" | ")}`)
                }
              }(pK), FK(pK);
              pK.draws.some((KK => "undefined" !== typeof WebGL2RenderingContext && KK.gl instanceof WebGL2RenderingContext)) || 0 === pK.draws.length ? function(KK) {
                const wK = [],
                  iK = new Map;
                for (const pK of KK)
                  if ("undefined" !== typeof WebGL2RenderingContext && pK.gl instanceof WebGL2RenderingContext)
                    for (const KK of pK.pages) iK.set("buf" === KK.kind ? KK.buffer : KK.texture, {
                      page: KK,
                      gl: pK.gl
                    });
                for (const [pK, {
                    page: aK,
                    gl: AK
                  }] of iK) {
                  const KK = PK.Z.get(pK);
                  if (!KK) {
                    wK.push(`${aK.kind}#${(0,PK.Q)(pK)}: no CPU copy (${PK.P.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === aK.kind) {
                    wK.push(oK(`buf#${KK.id}`, KK, JK(AK, aK.buffer, 0, KK.bytes.length)));
                    continue
                  }
                  const iK = eK(AK, aK.texture, KK.width, 0, KK.width * KK.height),
                    XK = 16 === KK.texelBytes ? new Uint8Array(iK.buffer) : new Uint8Array(new Uint16Array(iK).buffer);
                  wK.push(oK(`tex#${KK.id} (${16===KK.texelBytes?"records":"light"})`, KK, XK))
                }
                for (const pK of wK) gK(`page readback ${pK}`)
              }(pK.draws) : gK("page readback: none on WebGL1 (no buffer readback)")
            } catch (KK) {
              gK(`check failed: ${String(KK)}`)
            }
            wK()
          },
          AK = () => {
            if (pK.draws.length > 0 && !iK) return iK = !0, void setTimeout(aK, 0);
            iK || requestAnimationFrame(AK)
          };
        requestAnimationFrame(AK), setTimeout((() => {
          iK || (iK = !0, aK())
        }), 5e3)
      }))
    }
    var zK = iK(8330);
    let SK = !1;
    const mK = new WeakMap,
      TK = new WeakMap,
      GK = new WeakMap,
      EK = {
        gl: 0,
        lost: 0
      };
    let kK = {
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
      lK = {
        buffer: 0,
        texture: 0
      },
      nK = 0;

    function BK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (KK instanceof ArrayBuffer) return new Uint8Array(KK, wK, iK || void 0);
      if (!ArrayBuffer.isView(KK)) return null;
      const pK = "BYTES_PER_ELEMENT" in KK ? KK.BYTES_PER_ELEMENT : 1,
        aK = KK.byteOffset + wK * pK,
        AK = iK ? iK * pK : KK.byteLength - wK * pK;
      return new Uint8Array(KK.buffer, aK, Math.max(0, AK))
    }

    function Kw(KK, wK) {
      const iK = function(KK) {
        switch (KK) {
          case PK.f.ARRAY_BUFFER:
            return PK.f.ARRAY_BUFFER_BINDING;
          case PK.f.ELEMENT_ARRAY_BUFFER:
            return PK.f.ELEMENT_ARRAY_BUFFER_BINDING;
          case PK.f.COPY_READ_BUFFER:
            return PK.f.COPY_READ_BUFFER_BINDING;
          case PK.f.COPY_WRITE_BUFFER:
            return PK.f.COPY_WRITE_BUFFER_BINDING;
          case PK.f.UNIFORM_BUFFER:
            return PK.f.UNIFORM_BUFFER_BINDING;
          case PK.f.PIXEL_UNPACK_BUFFER:
            return PK.f.PIXEL_UNPACK_BUFFER_BINDING;
          case PK.f.TRANSFORM_FEEDBACK_BUFFER:
            return PK.f.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(wK);
      return iK ? KK.getParameter(iK) : null
    }

    function ww(KK) {
      const wK = PK.Z.get(KK);
      wK && (PK.P.shadowBytes -= wK.bytes.length, PK.Z.delete(KK))
    }

    function iw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      ww(KK), PK.P.shadowBytes + wK > PK.L ? PK.P.uncopied++ : (PK.P.shadowBytes += wK, PK.Z.set(KK, {
        id: (0, PK.Q)(KK),
        bytes: new Uint8Array(wK),
        width: iK,
        height: pK,
        texelBytes: aK,
        missed: 0
      }))
    }

    function pw(KK, wK) {
      for (const iK of ["deleteBuffer", "deleteTexture"])(0, zK.j)(KK, iK, (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return iK[0] && ww(iK[0]), (0, zK.h)(KK, this, iK)
      }));
      (0, zK.j)(KK, "shaderSource", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return iK[0] && "string" === typeof iK[1] && mK.set(iK[0], iK[1]), (0, zK.h)(KK, this, iK)
      })), (0, zK.j)(KK, "attachShader", (KK => function() {
        for (var wK, iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
        const AK = pK[0],
          XK = null !== (wK = TK.get(AK)) && void 0 !== wK ? wK : [];
        return XK.push(pK[1]), TK.set(AK, XK), (0, zK.h)(KK, this, pK)
      })), (0, zK.j)(KK, "linkProgram", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        return PK.P.inProbe || function(KK, wK) {
          var iK, pK, aK;
          "undefined" !== typeof HTMLCanvasElement && KK.canvas instanceof HTMLCanvasElement && function(KK) {
            if (Qw.has(KK)) return;
            Qw.add(KK);
            for (const wK of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) KK.addEventListener(wK, (KK => {
              EK.lost < zK.b && (EK.lost++, gK(`${wK}${"statusMessage"in KK?`: ${String(KK.statusMessage)}`:""}`))
            }))
          }(KK.canvas);
          PK.P.context ??= KK;
          const AK = null !== (iK = TK.get(wK)) && void 0 !== iK ? iK : [];
          let XK = "",
            VK = "";
          for (const WK of AK) {
            var rK;
            const KK = null !== (rK = mK.get(WK)) && void 0 !== rK ? rK : "";
            /\bgl_Position\b/.test(KK) ? XK = KK : VK = KK
          }
          const QK = {
            id: (0, PK.Q)(wK),
            name: null !== (pK = null === (aK = PK.G.exec(XK)) || void 0 === aK ? void 0 : aK[1]) && void 0 !== pK ? pK : null,
            gl: KK,
            vertex: XK,
            fragment: VK,
            terrain: Aw(XK),
            checked: !1,
            firstDraw: !1
          };
          if (GK.set(wK, QK), PK.U.push([wK, QK]), null !== QK.terrain) {
            const wK = AK.map((wK => {
              var iK;
              return null !== (iK = KK.getShaderInfoLog(wK)) && void 0 !== iK ? iK : ""
            })).filter((KK => "" !== KK.trim()));
            wK.length > 0 && IK(`program ${(0,PK.W)(QK)} (${QK.terrain}) shader logs:\n${LK(wK.join("\n"))}`)
          }
        }(this, iK[0]), aK
      })), (0, zK.j)(KK, "bufferData", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        if (!PK.P.inProbe) {
          const KK = Kw(this, iK[0]);
          if (KK) {
            var AK, XK, VK;
            const wK = "number" === typeof iK[1] ? null : BK(iK[1], null !== (AK = iK[3]) && void 0 !== AK ? AK : 0, null !== (XK = iK[4]) && void 0 !== XK ? XK : 0);
            var rK;
            if (iw(KK, "number" === typeof iK[1] ? iK[1] : null !== (VK = null === wK || void 0 === wK ? void 0 : wK.length) && void 0 !== VK ? VK : 0), wK) null === (rK = PK.Z.get(KK)) || void 0 === rK || rK.bytes.set(wK)
          }
        }
        return aK
      })), (0, zK.j)(KK, "bufferSubData", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        if (!PK.P.inProbe) {
          var AK, XK;
          const KK = Kw(this, iK[0]),
            wK = KK ? PK.Z.get(KK) : void 0,
            pK = BK(iK[2], null !== (AK = iK[3]) && void 0 !== AK ? AK : 0, null !== (XK = iK[4]) && void 0 !== XK ? XK : 0);
          if (wK && pK) {
            const KK = iK[1];
            wK.bytes.set(pK.subarray(0, Math.max(0, wK.bytes.length - KK)), KK), aw("buffer", wK, KK, pK.length)
          }
        }
        return aK
      })), wK && ((0, zK.j)(KK, "copyBufferSubData", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        if (!PK.P.inProbe) {
          const [KK, wK, pK, aK, AK] = iK, XK = Kw(this, KK), VK = Kw(this, wK), rK = XK ? PK.Z.get(XK) : void 0, QK = VK ? PK.Z.get(VK) : void 0;
          QK && (rK ? QK.bytes.set(rK.bytes.slice(pK, pK + AK), aK) : QK.missed++)
        }
        return aK
      })), (0, zK.j)(KK, "texStorage2D", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK),
          [, , AK, XK, VK] = iK;
        if (!PK.P.inProbe && (AK === PK.f.RGBA32UI || AK === PK.f.RGBA16UI)) {
          const KK = this.getParameter(PK.f.TEXTURE_BINDING_2D),
            wK = AK === PK.f.RGBA32UI ? 16 : 8;
          KK && (PK.M.set(KK, wK), iw(KK, XK * VK * wK, XK, VK, wK))
        }
        return aK
      })), (0, zK.j)(KK, "texSubImage2D", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        return !PK.P.inProbe && iK.length >= 9 && iK[0] === PK.f.TEXTURE_2D && 0 === iK[1] && function(KK, wK) {
          var iK;
          const pK = KK.getParameter(PK.f.TEXTURE_BINDING_2D),
            aK = pK ? PK.Z.get(pK) : void 0;
          if (!aK) return;
          const [, , AK, XK, VK, rK] = wK;
          let QK = BK(wK[8], null !== (iK = wK[9]) && void 0 !== iK ? iK : 0);
          if (null === QK && "number" === typeof wK[8]) {
            const iK = Kw(KK, PK.f.PIXEL_UNPACK_BUFFER),
              pK = iK ? PK.Z.get(iK) : void 0;
            QK = pK ? pK.bytes.subarray(wK[8]) : null
          }
          if (null === QK) return void aK.missed++;
          const WK = KK.getParameter(PK.f.UNPACK_ROW_LENGTH) || VK,
            UK = KK.getParameter(PK.f.UNPACK_SKIP_ROWS),
            vK = KK.getParameter(PK.f.UNPACK_SKIP_PIXELS),
            sK = aK.texelBytes;
          for (let jK = 0; jK < rK; jK++) {
            const KK = ((UK + jK) * WK + vK) * sK,
              wK = ((XK + jK) * aK.width + AK) * sK;
            aK.bytes.set(QK.subarray(KK, KK + VK * sK), wK)
          }
          aw("texture", aK, (XK * aK.width + AK) * sK, VK * rK * sK)
        }(this, iK), aK
      })), (0, zK.j)(KK, "copyTexSubImage2D", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = iK[0] === PK.f.TEXTURE_2D ? this.getParameter(PK.f.TEXTURE_BINDING_2D) : null,
          AK = aK ? PK.Z.get(aK) : void 0;
        return AK && AK.missed++, (0, zK.h)(KK, this, iK)
      })));
      for (const iK of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, zK.j)(KK, iK, (KK => function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        const AK = (0, zK.h)(KK, this, pK);
        return PK.P.inProbe || Vw(this, iK, pK), AK
      }));
      (0, zK.j)(KK, "getExtension", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        const aK = (0, zK.h)(KK, this, iK);
        return aK && "object" === typeof aK && function(KK, wK, iK) {
          const pK = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(wK in pK) || iK.bloxdRenderDebug) return;
          iK.bloxdRenderDebug = !0;
          for (const aK of pK[wK]) {
            const wK = iK[aK];
            "function" === typeof wK && (iK[aK] = function() {
              for (var pK = arguments.length, AK = new Array(pK), XK = 0; XK < pK; XK++) AK[XK] = arguments[XK];
              const VK = (0, zK.h)(wK, iK, AK);
              return PK.P.inProbe || Vw(KK, aK, AK), VK
            })
          }
        }(this, iK[0], aK), aK
      }))
    }

    function aw(KK, wK, iK, pK) {
      lK[KK] += pK, nK < 32 && wK.bytes.length >= 1 << 20 && (nK++, IK(`upload ${KK} #${wK.id} +${iK} ${pK} B`))
    }

    function Aw(KK) {
      if (!KK.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(KK) || /in uvec3 _p2vs_location0\b/.test(KK) ? "inst" : "tex"
    }

    function Xw(KK, wK, iK) {
      var pK;
      if (iK.checked) return;
      iK.checked = !0;
      const aK = KK.getProgramParameter(wK, PK.f.LINK_STATUS),
        AK = (null !== (pK = KK.getProgramInfoLog(wK)) && void 0 !== pK ? pK : "").trim();
      var XK;
      null === iK.terrain && aK || (gK(`program ${(0,PK.W)(iK)} ${null!==(XK=iK.terrain)&&void 0!==XK?XK:"other"} link ${aK?"ok":"FAILED"}${AK?`: ${LK(AK,300)}`:""}`), AK && IK(`program ${(0,PK.W)(iK)} link log:\n${LK(AK)}`))
    }

    function Vw(KK, wK, iK) {
      var pK;
      const aK = KK.getParameter(PK.f.CURRENT_PROGRAM),
        AK = aK ? GK.get(aK) : void 0;
      if (!aK || !AK) return;
      const XK = null !== (pK = AK.terrain) && void 0 !== pK ? pK : "other",
        {
          bv: VK,
          instances: rK
        } = function(KK, wK) {
          switch (KK) {
            case "drawArrays":
              return {
                bv: [
                  [wK[1], wK[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                bv: [
                  [wK[1], wK[2]]
                ], instances: wK[3]
              };
            case "drawElements":
              return {
                bv: [
                  [0, wK[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                bv: [
                  [0, wK[1]]
                ], instances: wK[4]
              };
            case "multiDrawArraysWEBGL": {
              const KK = wK[1],
                iK = wK[3],
                pK = wK[2],
                aK = wK[4],
                AK = [];
              for (let XK = 0; XK < wK[5]; XK++) AK.push([KK[pK + XK], iK[aK + XK]]);
              return {
                bv: AK,
                instances: 1
              }
            }
            default:
              return {
                bv: [], instances: 0
              }
          }
        }(wK, iK),
        QK = "inst" === AK.terrain ? rK : VK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return KK + iK
        }), 0) / 6;
      if (kK[XK].draws++, kK[XK].faces += QK, null === AK.terrain) return;
      if (PK.P.context = KK, !AK.firstDraw) {
        AK.firstDraw = !0, Xw(KK, aK, AK), rw || (rw = !0, gK(function(KK) {
          var wK;
          const iK = KK.getParameter(PK.f.DEPTH_FUNC),
            pK = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let aK = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in KK && KK.getParameter(PK.f.DRAW_FRAMEBUFFER_BINDING)) {
            const wK = KK;
            aK = wK.getFramebufferAttachmentParameter(PK.f.DRAW_FRAMEBUFFER, PK.f.DEPTH_ATTACHMENT, PK.f.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(wK.getFramebufferAttachmentParameter(PK.f.DRAW_FRAMEBUFFER,PK.f.DEPTH_ATTACHMENT,PK.f.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(wK.getFramebufferAttachmentParameter(PK.f.DRAW_FRAMEBUFFER,PK.f.DEPTH_ATTACHMENT,PK.f.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const AK = KK.getParameter(PK.f.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(wK=pK[iK])&&void 0!==wK?wK:`0x${iK.toString(16)}`} clear ${AK}${516===iK||518===iK?" (reverse-Z)":""}, samples ${String(KK.getParameter(PK.f.SAMPLES))}, ${aK}`
        }(KK)));
        const iK = KK.getError();
        iK !== PK.f.NO_ERROR && EK.gl < zK.b && (EK.gl++, gK(`GL error 0x${iK.toString(16)} after program ${(0,PK.W)(AK)}'s first terrain draw (${wK})`))
      }
      const WK = PK.P.pendingCheck;
      null !== WK && (WK.terrainDraws++, WK.draws.length < zK.e && HK(KK, aK, AK, wK, VK, rK))
    }
    let rw = !1;
    const Qw = new WeakSet;
    var Ww = iK(7649),
      Uw = iK(8342);
    const vw = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let sw = !1;
    const jw = new WeakSet,
      tw = new WeakMap,
      Rw = new WeakMap,
      Pw = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let uw = 0,
      Yw = !1,
      qw = null,
      gw = {
        draws: 0,
        faces: 0
      };

    function Iw(KK) {
      const wK = globalThis[KK];
      return null === wK || void 0 === wK ? void 0 : wK.prototype
    }

    function Lw(KK) {
      return KK && "function" === typeof KK[Symbol.iterator] ? [...KK].sort().join(" ") : ""
    }

    function Hw(KK, wK) {
      const iK = null !== KK && void 0 !== KK ? KK : {},
        pK = null !== wK && void 0 !== wK ? wK : Object.keys(Object.getPrototypeOf(iK)).concat(Object.keys(iK));
      return [...new Set(pK)].filter((KK => "number" === typeof iK[KK])).map((KK => `${KK} ${String(iK[KK])}`)).join(", ")
    }

    function hw(KK, wK) {
      var iK;
      const pK = null !== (iK = wK.vertex) && void 0 !== iK ? iK : {};
      if (pK.module && jw.has(pK.module)) {
        var aK;
        const iK = String(null !== (aK = pK.entryPoint) && void 0 !== aK ? aK : "");
        if (iK.startsWith("vs_packed") && tw.set(KK, iK), !Yw) {
          var AK, XK, VK, rK, QK;
          Yw = !0;
          const KK = null !== (AK = wK.depthStencil) && void 0 !== AK ? AK : {},
            pK = null !== (XK = wK.multisample) && void 0 !== XK ? XK : {},
            aK = String(null !== (VK = KK.depthCompare) && void 0 !== VK ? VK : "");
          gK(`WebGPU terrain pipeline ${iK}: depth ${String(null!==(rK=KK.format)&&void 0!==rK?rK:"none")} ${aK}${aK.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(QK=pK.count)&&void 0!==QK?QK:1)}`)
        }
      }
    }

    function Nw(KK) {
      (0, zK.j)(KK, "setPipeline", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return Rw.set(this, iK[0]), (0, zK.h)(KK, this, iK)
      }));
      for (const wK of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, zK.j)(KK, wK, (KK => function() {
        const iK = Rw.get(this),
          pK = iK ? tw.get(iK) : void 0;
        for (var aK = arguments.length, AK = new Array(aK), XK = 0; XK < aK; XK++) AK[XK] = arguments[XK];
        return void 0 !== pK && bw(wK, pK, AK), (0, zK.h)(KK, this, AK)
      }))
    }

    function bw(KK, wK, iK) {
      var pK;
      (gw.draws++, "draw" === KK || "drawIndexed" === KK) && (gw.faces += iK[0] * (null !== (pK = iK[1]) && void 0 !== pK ? pK : 1) / 6);
      if (null !== qw && qw.length < zK.e) {
        const pK = ("draw" === KK ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === KK ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((wK, pK) => {
          const aK = KK.endsWith("Indirect") ? iK[1] : iK[pK];
          return `${wK} ${String(null!==aK&&void 0!==aK?aK:"instances"===wK?1:0)}`
        }));
        qw.push(`  ${wK} ${KK} ${pK.join(" ")}`)
      }
    }

    function Cw() {
      if (sw || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      sw = !0, (0, zK.j)(Iw("GPU"), "requestAdapter", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return (0, zK.h)(KK, this, iK).then((KK => {
          var wK;
          KK ? function(KK) {
            var wK;
            const iK = null !== (wK = KK.info) && void 0 !== wK ? wK : {};
            gK(`WebGPU adapter ${["vendor","architecture","device","description"].map((KK=>{var wK;return`${KK} "${String(null!==(wK=iK[KK])&&void 0!==wK?wK:"")}"`})).join(" ")}${KK.isFallbackAdapter?" (fallback)":""}`), gK(`WebGPU adapter features ${Lw(KK.features)}`), gK(`WebGPU adapter limits ${Hw(KK.limits,vw)}`), IK(`WebGPU adapter all limits ${Hw(KK.limits,null)}`)
          }(KK) : gK(`WebGPU requestAdapter(${JSON.stringify(null!==(wK=iK[0])&&void 0!==wK?wK:{})}) gave none`);
          return KK
        }))
      })), (0, zK.j)(Iw("GPUAdapter"), "requestDevice", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return (0, zK.h)(KK, this, iK).then((KK => (function(KK) {
          gK(`WebGPU device features ${Lw(KK.features)}`), gK(`WebGPU device limits ${Hw(KK.limits,vw)}`), KK.addEventListener("uncapturederror", (KK => {
            if (Pw.uncaptured < zK.b) {
              var wK, iK, pK;
              Pw.uncaptured++;
              const aK = KK.error;
              gK(`WebGPU uncaptured ${null!==(wK=null===aK||void 0===aK||null===(iK=aK.constructor)||void 0===iK?void 0:iK.name)&&void 0!==wK?wK:"error"}: ${LK(String(null!==(pK=null===aK||void 0===aK?void 0:aK.message)&&void 0!==pK?pK:""),600)}`)
            }
          }));
          const wK = KK.lost;
          null === wK || void 0 === wK || wK.then((KK => {
            var wK;
            gK(`WebGPU device lost (${String(KK.reason)}): ${LK(String(null!==(wK=KK.message)&&void 0!==wK?wK:""),600)}`)
          }))
        }(KK), KK)), (KK => {
          throw gK(`WebGPU requestDevice failed: ${String(KK)}`), KK
        }))
      }));
      const KK = Iw("GPUDevice");
      (0, zK.j)(KK, "createShaderModule", (KK => function() {
        for (var wK, iK, pK = arguments.length, aK = new Array(pK), AK = 0; AK < pK; AK++) aK[AK] = arguments[AK];
        const XK = (0, zK.h)(KK, this, aK);
        return function(KK, wK) {
          const iK = wK.includes("decodeQuad");
          iK && jw.add(KK);
          const pK = KK.getCompilationInfo;
          null === pK || void 0 === pK || pK.call(KK).then((KK => {
            if (0 === KK.messages.length && !iK) return;
            const wK = {};
            for (const iK of KK.messages) {
              var pK;
              wK[String(iK.type)] = (null !== (pK = wK[String(iK.type)]) && void 0 !== pK ? pK : 0) + 1
            }
            const aK = KK.messages.map((KK => `${String(KK.type)} ${String(KK.lineNum)}:${String(KK.linePos)} ${String(KK.message)}`)).join("\n");
            Pw.compile < zK.b && (Pw.compile++, gK(`WebGPU ${iK?"terrain ":""}shader module compiled: ${JSON.stringify(wK)}${aK?` first: ${LK(aK.split("\n")[0],300)}`:""}`)), aK && IK(`WebGPU shader module messages:\n${LK(aK)}`)
          }))
        }(XK, String(null !== (wK = (null !== (iK = aK[0]) && void 0 !== iK ? iK : {}).code) && void 0 !== wK ? wK : "")), XK
      })), (0, zK.j)(KK, "createRenderPipeline", (KK => function() {
        for (var wK, iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
        const AK = (0, zK.h)(KK, this, pK);
        return hw(AK, null !== (wK = pK[0]) && void 0 !== wK ? wK : {}), AK
      })), (0, zK.j)(KK, "createRenderPipelineAsync", (KK => function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return (0, zK.h)(KK, this, iK).then((KK => {
          var wK;
          return hw(KK, null !== (wK = iK[0]) && void 0 !== wK ? wK : {}), KK
        }), (KK => {
          var wK;
          throw function(KK, wK) {
            var iK, pK, aK;
            if (Pw.rejected >= zK.b) return;
            Pw.rejected++;
            const {
              reason: AK,
              message: XK
            } = null !== wK && void 0 !== wK ? wK : {}, VK = String(null !== (iK = (null !== (pK = KK.vertex) && void 0 !== pK ? pK : {}).entryPoint) && void 0 !== iK ? iK : "");
            gK(`WebGPU pipeline "${String(null!==(aK=KK.label)&&void 0!==aK?aK:"")}" ${VK} rejected (${String(null!==AK&&void 0!==AK?AK:"no reason")}): ${LK(String(null!==XK&&void 0!==XK?XK:wK),600)}`)
          }(null !== (wK = iK[0]) && void 0 !== wK ? wK : {}, KK), KK
        }))
      })), (0, zK.j)(Iw("GPUCanvasContext"), "configure", (KK => function() {
        for (var wK, iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
        const AK = null !== (wK = pK[0]) && void 0 !== wK ? wK : {};
        var XK, VK;
        uw++ < 3 && gK(`WebGPU canvas ${String(AK.format)} ${String(null!==(XK=AK.colorSpace)&&void 0!==XK?XK:"srgb")} alpha ${String(null!==(VK=AK.alphaMode)&&void 0!==VK?VK:"opaque")}`);
        return (0, zK.h)(KK, this, pK)
      })), Nw(Iw("GPURenderPassEncoder")), Nw(Iw("GPURenderBundleEncoder"))
    }
    const Dw = 1e4,
      Jw = 6e4,
      Mw = 5e3,
      Ow = 3e3,
      dw = 100;
    let fw = null,
      ew = !1,
      ow = {
        ...Ww.d
      },
      Fw = !1,
      Zw = null,
      xw = 0,
      yw = () => {};
    const zw = new Promise((KK => {
      yw = KK
    }));

    function Sw() {
      var KK;
      ew || (ew = !0, ow = Object.assign(window.bloxdRenderDebug ??= {
        ...Ww.d
      }, {
        faceCull: "0" === (0, AK.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (KK = (0, AK.m)("adrenoProbe")) && void 0 !== KK ? KK : ""
      }), gK("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), SK || "undefined" === typeof window || (SK = !0, "undefined" !== typeof WebGL2RenderingContext && pw(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && pw(WebGLRenderingContext.prototype, !1)), Cw(), (0, AK.e)("renderProbe", (() => {
        lw("console")
      })), Ew(), setInterval(Bw, Mw))
    }

    function mw(KK) {
      var wK, iK;
      Sw(), fw = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.backend) && void 0 !== wK ? wK : null;
      const pK = `, renderer param ${null!==(iK=(0,AK.m)("renderer"))&&void 0!==iK?iK:"none"}, faceCull ${"0"===ow.faceCull?"off (whole parts)":"on"}, adrenoProbe ${ow.adrenoProbe||"none"}`;
      gK(`${(0,Uw.b)(KK)}${null===KK?"":pK}`)
    }

    function Tw() {
      const KK = performance.now(),
        wK = Gw(zw, Dw, Jw).then((wK => lw(`${Math.round((performance.now()-KK)/1e3)} s after playable${wK?"":", no terrain drawn yet"}`)));
      (0, aK.d)(gK, (async () => {
        await wK, await Zw
      }))
    }
    async function Gw(KK, wK, iK) {
      const aK = (0, pK.e)(iK).then((() => !1));
      return await (0, pK.e)(wK), Promise.race([KK.then((() => !0)), aK])
    }

    function Ew() {
      requestAnimationFrame((() => {
        xw++, Ew()
      }))
    }

    function kw() {
      var KK, wK, iK;
      if (Fw) return;
      (Fw = !0, gK(`renderer caps ${null!==(KK=ow.caps)&&void 0!==KK?KK:"(not noted)"}; terrain fetch ${null!==(wK=ow.fetch)&&void 0!==wK?wK:"(not noted)"}`), ow.adrenoProbe) && gK(`adrenoProbe ${ow.adrenoProbe} asked; in force (storage fetch only): ${null!==(iK=ow.probe)&&void 0!==iK?iK:"(not noted)"}`);
      const pK = PK.P.context;
      if (pK) {
        for (const KK of function(KK) {
            var wK;
            const iK = [],
              pK = KK.getExtension("WEBGL_debug_renderer_info"),
              aK = pK ? KK.getParameter(pK.UNMASKED_VENDOR_WEBGL) : "(masked)",
              AK = pK ? KK.getParameter(pK.UNMASKED_RENDERER_WEBGL) : "(masked)";
            iK.push(`GL ${String(KK.getParameter(KK.VERSION))} | ${String(KK.getParameter(KK.SHADING_LANGUAGE_VERSION))} | ${String(KK.getParameter(KK.VENDOR))} / ${String(KK.getParameter(KK.RENDERER))}`), iK.push(`GL unmasked ${aK} / ${AK}`);
            const XK = [
              ["MAX_TEXTURE_SIZE", KK.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", KK.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", KK.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", KK.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", KK.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", KK.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", KK.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in KK && XK.push(["MAX_UNIFORM_BLOCK_SIZE", KK.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", KK.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", KK.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", KK.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), iK.push(`GL limits ${XK.map((wK=>{let[iK,pK]=wK;return`${iK} ${String(KK.getParameter(pK))}`})).join(", ")}`);
            const VK = (wK, iK) => {
              const pK = KK.getShaderPrecisionFormat(wK, KK.HIGH_FLOAT),
                aK = KK.getShaderPrecisionFormat(wK, KK.HIGH_INT);
              return `${iK} highp float ${pK?`${pK.rangeMin}/${pK.rangeMax}/${pK.precision}`:"?"} int ${aK?`${aK.rangeMin}/${aK.rangeMax}/${aK.precision}`:"?"}`
            };
            iK.push(`GL precision ${VK(KK.VERTEX_SHADER,"VS")}, ${VK(KK.FRAGMENT_SHADER,"FS")}`);
            const rK = KK.getContextAttributes();
            return iK.push(`GL context ${JSON.stringify(rK)} drawingBuffer ${KK.drawingBufferWidth}x${KK.drawingBufferHeight}${"drawingBufferFormat"in KK?` format 0x${Number(KK.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in KK?` ${String(KK.drawingBufferColorSpace)}`:""}`), iK.push(`GL extensions ${(null!==(wK=KK.getSupportedExtensions())&&void 0!==wK?wK:[]).join(" ")}`), iK
          }(pK)) gK(KK);
        ! function() {
          if (!PK.P.context) return;
          let KK = 0,
            wK = 0;
          for (const [iK, pK] of PK.U) !pK.gl.isContextLost() && pK.gl.isProgram(iK) && (wK++, Xw(pK.gl, iK, pK), null !== pK.terrain && KK++);
          gK(`programs: ${wK} live of ${PK.U.length} linked, ${KK} packed terrain; CPU page copies ${Math.round(PK.P.shadowBytes/1048576)} MiB (${PK.P.uncopied} over budget)`)
        }()
      }
    }

    function lw(KK) {
      return Zw ??= async function(KK) {
        kw(), "webgpu" === fw ? (nw(), "1" === ow.slotCheck && gK("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), ow.slotCheck = "1", await
          function(KK) {
            if (null !== qw) return Promise.resolve();
            const wK = [];
            return qw = wK, new Promise((iK => {
              setTimeout((() => {
                qw = null, gK(`WebGPU draw ranges (${KK}): ${wK.length} terrain draws recorded in a second (first ${zK.e}; bundles replay without new ones)`);
                for (const KK of wK) gK(KK);
                iK()
              }), 1e3)
            }))
          }(KK), await async function() {
            if (await (0, Ww.h)(ow, "slotCheck", ["1"], Ow, dw), "1" === ow.slotCheck) return void gK(`slot check: no answer in ${Ow} ms (only the storage fetch has one; a later answer logs on its own)`);
            nw()
          }()) : await yK(KK);
        gK(`check (${KK}) done: bloxdDebug.save() downloads it all`)
      }(KK).catch((wK => {
        gK(`check (${KK}) failed: ${String(wK)}`)
      })).finally((() => {
        Zw = null
      })), Zw
    }

    function nw() {
      void 0 !== ow.slotCheck && "1" !== ow.slotCheck && (gK(ow.slotCheck), delete ow.slotCheck)
    }

    function Bw() {
      const KK = KK => xw ? (KK / xw).toFixed(1) : "0",
        wK = function() {
          const KK = gw;
          return gw = {
            draws: 0,
            faces: 0
          }, KK
        }(),
        iK = function() {
          const KK = kK;
          return kK = {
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
          }, KK
        }(),
        pK = function() {
          const KK = lK;
          return lK = {
            buffer: 0,
            texture: 0
          }, KK
        }();
      nw(), ("webgpu" === fw ? wK.draws : iK.inst.draws + iK.tex.draws) > 0 && yw();
      const aK = "webgpu" === fw ? [`terrain ${KK(wK.draws)} draws ${KK(wK.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((KK => iK[KK].draws > 0)).map((wK => `${wK} ${KK(iK[wK].draws)} draws ${KK(iK[wK].faces)} faces a frame`));
      gK(`${xw} frames: ${aK.join(", ")||"no draws"}; uploaded ${Math.round(pK.buffer/1024)} KiB to buffers, ${Math.round(pK.texture/1024)} KiB to data textures`), xw = 0
    }
  },
  8323: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => sK,
      G: () => RK,
      J: () => XK,
      L: () => jK,
      M: () => YK,
      P: () => qK,
      Q: () => LK,
      U: () => PK,
      V: () => AK,
      W: () => cK,
      Z: () => uK,
      b: () => rK,
      d: () => QK,
      e: () => WK,
      f: () => pK,
      j: () => tK,
      n: () => VK,
      r: () => UK,
      v: () => vK,
      z: () => aK
    });
    const pK = {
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
      aK = "_vs2fs_location0";

    function AK(KK) {
      return KK.replace(`\nvec3 ${aK} = vec3(0);\n`, `\nout vec3 ${aK};\n`)
    }
    const XK = 0,
      VK = 4,
      rK = 6,
      QK = [0, 1, 2, 0, 2, 3],
      WK = 2048,
      UK = 4,
      vK = 256,
      sK = 64,
      jK = 268435456,
      tK = 65536,
      RK = /^#version [^\n]*\/\/ program (\S+)$/m;

    function cK(KK) {
      return null === KK.name ? `#${KK.id}` : `#${KK.id} ${KK.name}`
    }
    const PK = [],
      uK = new WeakMap,
      YK = new WeakMap,
      qK = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let gK = 1;
    const IK = new WeakMap;

    function LK(KK) {
      if (null === KK) return 0;
      let wK = IK.get(KK);
      return void 0 === wK && (wK = gK++, IK.set(KK, wK)), wK
    }
  },
  8330: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => AK,
      h: () => XK,
      j: () => VK
    });
    var pK = iK(8333);
    const aK = 20,
      AK = 24,
      XK = Reflect.apply;

    function VK(KK, wK, iK) {
      if (!KK) return;
      const aK = KK[wK];
      if ("function" === typeof aK) {
        const AK = iK(aK);
        KK[wK] = AK, (0, pK.k)(AK, aK)
      }
    }
  },
  8342: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(6533);

    function aK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pK.c)();
      if (null === KK) return "backend: none picked (no renderer build)";
      const aK = KK.adapter ? `${KK.adapter.vendor}/${KK.adapter.architecture}` : "none",
        AK = null !== (wK = KK.featureLevel) && void 0 !== wK ? wK : KK.adapter ? "core" : "none",
        XK = null === iK ? "" : `, android_compat_webgpu_v1 ${iK}`;
      return `backend ${KK.backend}: reason ${KK.reason}, source ${KK.source}, adapter ${aK}, featureLevel ${AK}${XK}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);