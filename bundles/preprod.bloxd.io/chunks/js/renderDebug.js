export const id = 65;
export const ids = [65];
export const modules = {
  7615: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(25),
      OE = XE(33),
      pE = XE(1649),
      lE = XE(1726);
    const UE = 3e4,
      DE = 1e3;

    function qE() {
      return "visible" === document.visibilityState && "inGame" === uE.e.get("gameState") && (0, pE.u)()
    }

    function CE(EE, mE) {
      (0, lE.m)() || function(EE, mE, XE) {
        let uE = 0;
        const OE = setInterval((() => {
          mE() && (uE += DE, uE >= EE && (clearInterval(OE), XE()))
        }), DE)
      }(UE, qE, (() => {
        mE().then((() => {
          EE(`saved for the player after ${UE/1e3} s of play`), (0, lE.D)(), OE.n.DI("chat", {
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
  7608: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      installRenderDebug: () => Fm,
      renderDebugPlayable: () => Gm,
      startRenderDebug: () => wm,
      waitForDraw: () => nm
    });
    var uE = XE(2530),
      OE = XE(7615),
      pE = XE(1726);
    const lE = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function UE(EE) {
      return 7 & EE
    }

    function DE(EE) {
      return EE >>> 11 & 1
    }

    function qE(EE) {
      return [1 + (EE >>> 18 & 63), 1 + (EE >>> 24 & 63)]
    }

    function CE(EE, mE) {
      const [XE, , uE] = EE, OE = UE(uE), pE = function(EE, mE, XE) {
        return mE + (1 === (22 >>> EE & 1) ? 4 - XE : XE) & 3
      }(OE, DE(uE), mE), lE = OE >>> 1, [CE, IE] = qE(XE), cE = 1 === pE || 2 === pE ? CE : 0, LE = pE >= 2 ? IE : 0, ME = [63 & XE, XE >>> 6 & 63, XE >>> 12 & 63];
      return ME[2 === lE ? 0 : 2] += cE, ME[1 === lE ? 0 : 1] += LE, ME[1] += function(EE, mE, XE) {
        if (EE >>> 21 & 1) return 0;
        const uE = mE >>> 1 !== 1;
        return (uE ? XE >= 2 : 2 === mE) ? -(EE >>> 12 & 15) / 16 : uE ? (EE >>> 24 & 15) / 16 : 0
      }(uE, OE, pE), ME
    }

    function IE(EE) {
      const mE = Math.max(...qE(EE[0]));
      return 1 === mE ? "1" : mE <= 4 ? "2-4" : mE <= 16 ? "5-16" : "17-64"
    }
    const cE = 16;

    function LE(EE) {
      let mE = 2166136261;
      for (let XE = 0; XE < EE.length; XE++) mE = Math.imul(mE ^ EE[XE], 16777619);
      return mE >>> 0
    }

    function ME(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const uE = Math.max(0, mE - XE),
        OE = Math.min(EE.length, mE + XE),
        pE = [];
      for (let lE = uE; lE < OE; lE++) {
        const XE = EE[lE].toString(16).padStart(2, "0");
        pE.push(lE === mE ? `[${XE}]` : XE)
      }
      return pE.join(" ")
    }
    var eE = XE(7617);
    class AE {
      constructor(EE, mE) {
        this.print = EE, this.now = mE, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.II = [], this.dropped = 0
      }
      line(EE) {
        const mE = this.now();
        if (mE - this.second >= 1e3 && (this.second = mE, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(EE);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${EE} (the last line here: the rest go to bloxdDebug.save())` : EE)
      }
      keep(EE) {
        this.sections++, this.store(EE)
      }
      store(EE) {
        this.II.push(`${new Date(Date.now()).toISOString()} ${EE}`), this.II.length > 2e4 && (this.II.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.II].join("\n")
      }
    }
    let PE = null;

    function oE() {
      if (null === PE) {
        const EE = new AE((EE => {
          (0, pE.f)("render", EE)
        }), (() => performance.now()));
        (0, pE.e)("render", (() => EE.dump())), PE = EE
      }
      return PE
    }

    function JE(EE) {
      oE().line(EE)
    }

    function TE(EE) {
      oE().keep(EE)
    }

    function yE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return EE.length <= mE ? EE : `${EE.slice(0,mE)}... (${EE.length-mE} more characters)`
    }

    function bE(EE, mE, XE, uE, OE, pE) {
      const lE = eE.P.pendingCheck;
      if (null === lE) return;
      const UE = "undefined" !== typeof WebGL2RenderingContext && EE instanceof WebGL2RenderingContext,
        DE = {
          gl: EE,
          program: XE,
          call: uE,
          Dc: OE,
          instances: pE,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (lE.draws.push(DE), UE) try {
        const uE = function(EE) {
          const mE = [],
            XE = new Map,
            uE = Math.min(16, EE.getParameter(eE.j.MAX_VERTEX_ATTRIBS));
          for (let OE = 0; OE < uE; OE++) {
            if (!EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const uE = EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              pE = EE.getVertexAttribOffset(OE, eE.j.VERTEX_ATTRIB_ARRAY_POINTER),
              lE = EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              UE = EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_SIZE),
              DE = EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_TYPE),
              qE = "VERTEX_ATTRIB_ARRAY_INTEGER" in EE && EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              CE = "VERTEX_ATTRIB_ARRAY_DIVISOR" in EE ? EE.getVertexAttrib(OE, eE.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            XE.set(OE, {
              buffer: uE,
              offset: pE,
              stride: lE
            }), mE.push(`@${OE} buf#${(0,eE.S)(uE)} +${pE} stride ${lE} ${UE}x0x${DE.toString(16)}${qE?" int":""} div ${CE}`)
          }
          return {
            lines: mE,
            byLocation: XE
          }
        }(EE);
        if (DE.attributes = uE.lines, "inst" === XE.terrain) {
          const {
            group: OE,
            chunk: UE
          } = function(EE, mE, XE) {
            const uE = mE.get(eE.b),
              OE = EE.getVertexAttrib(eE.b, eE.j.CURRENT_VERTEX_ATTRIB),
              pE = uE ? `+${uE.offset}` : OE ? Array.from(OE).slice(0, 3).join(",") : "?";
            let lE = XE.groups.get(pE);
            return void 0 === lE && (lE = XE.groups.size, XE.groups.set(pE, lE)), {
              group: lE,
              chunk: pE
            }
          }(EE, uE.byLocation, lE);
          DE.group = OE, DE.chunk = UE;
          for (const EE of [eE.F, eE.r]) {
            var qE;
            const mE = null === (qE = uE.byLocation.get(EE)) || void 0 === qE ? void 0 : qE.buffer;
            mE && DE.pages.push({
              kind: "buf",
              buffer: mE
            })
          }! function(EE, mE, XE, uE, OE, pE, lE) {
            const UE = uE.get(eE.F),
              DE = lE.parts.get(pE);
            if (void 0 === DE && lE.parts.size >= eE.t) return;
            const qE = Math.min(OE, eE.z, eE.w - (null !== DE && void 0 !== DE ? DE : 0));
            if (null === UE || void 0 === UE || !UE.buffer || qE <= 0) return;
            const CE = HE(EE, mE, XE);
            if (!CE) return;
            const IE = UE.stride || 12,
              cE = SE(EE, UE.buffer, UE.offset, (qE - 1) * IE + 12),
              LE = new DataView(cE.buffer),
              ME = function(EE, mE) {
                const XE = function(EE) {
                    const mE = RE.get(EE);
                    if (void 0 !== mE && (null === mE || EE.isProgram(mE))) return mE;
                    eE.P.inProbe = !0;
                    let XE = null;
                    try {
                      XE = hE(EE, iE, sE, "fed", "the record feed")
                    } finally {
                      eE.P.inProbe = !1
                    }
                    return RE.set(EE, XE), XE
                  }(EE),
                  uE = XE ? QE(EE, XE, mE, (() => {
                    EE.drawArraysInstanced(eE.j.POINTS, 0, 1, mE)
                  }), "decode probe input (the record feed)") : null;
                return uE ? new Uint32Array(uE.buffer) : null
              }(EE, qE);
            ME || lE.fed.failed++;
            const AE = QE(EE, CE, 4 * qE, (() => {
              EE.drawArraysInstanced(eE.j.POINTS, 0, 4, qE)
            }));
            if (!AE) return;
            lE.parts.set(pE, (null !== DE && void 0 !== DE ? DE : 0) + qE);
            for (let eE = 0; eE < qE; eE++) {
              const EE = eE * IE,
                mE = [LE.getUint32(EE, !0), LE.getUint32(EE + 4, !0), LE.getUint32(EE + 8, !0)],
                XE = ME ? [ME[3 * eE], ME[3 * eE + 1], ME[3 * eE + 2]] : mE;
              ME && (lE.fed.records++, XE.some(((EE, XE) => EE !== mE[XE])) && (lE.fed.differing++, lE.fed.first.length < 8 && lE.fed.first.push(`part ${pE} instance ${eE}: fed ${XE.map(WE).join(" ")} buffer ${mE.map(WE).join(" ")}`)));
              for (let uE = 0; uE < 4; uE++) {
                const EE = 3 * (4 * eE + uE);
                lE.vertices.push({
                  record: XE,
                  slot: uE,
                  group: pE,
                  gpu: [AE[EE], AE[EE + 1], AE[EE + 2]]
                })
              }
            }
          }(EE, mE, XE, uE.byLocation, pE, OE, lE)
        } else {
          const uE = BE(EE, mE, 16),
            pE = BE(EE, mE, 8);
          for (const EE of [uE, pE]) EE && DE.pages.push({
            kind: "tex",
            texture: EE
          });
          uE && function(EE, mE, XE, uE, OE, pE) {
            if (pE.parts.size >= eE.t) return;
            const lE = HE(EE, mE, XE);
            if (!lE) return;
            let UE = 6 * eE.w;
            const DE = [];
            for (const [LE, ME] of OE) {
              const EE = Math.min(ME, UE, Math.max(6, 6 * Math.floor(eE.w / OE.length)));
              EE > 0 && (DE.push([LE, EE]), UE -= EE)
            }
            const qE = DE.reduce(((EE, mE) => {
                let [, XE] = mE;
                return EE + XE
              }), 0),
              CE = QE(EE, lE, qE, (() => {
                for (const [mE, XE] of DE) EE.drawArrays(eE.j.POINTS, mE, XE)
              }));
            if (!CE) return;
            let IE = 0;
            for (const [LE, ME] of DE) {
              const mE = Math.floor(LE / 6),
                XE = Math.floor((LE + ME - 1) / 6) - mE + 1,
                OE = fE(EE, uE, eE.g, mE, XE);
              for (let EE = LE; EE < LE + ME; EE++, IE++) {
                var cE;
                const XE = 4 * (Math.floor(EE / 6) - mE),
                  uE = [OE[XE], OE[XE + 1], OE[XE + 2]];
                pE.parts.set(OE[XE + 3], (null !== (cE = pE.parts.get(OE[XE + 3])) && void 0 !== cE ? cE : 0) + (EE % 6 === 0 ? 1 : 0)), pE.vertices.push({
                  record: uE,
                  slot: eE.d[EE % 6],
                  group: OE[XE + 3],
                  gpu: [CE[3 * IE], CE[3 * IE + 1], CE[3 * IE + 2]]
                })
              }
            }
          }(EE, mE, XE, uE, OE, lE)
        }
      } catch (CE) {
        JE(`decode probe failed on program ${(0,eE._)(XE)}: ${String(CE)}`)
      }
    }

    function HE(EE, mE, XE) {
      if (void 0 !== XE.probe) return XE.probe && jE(EE, mE, XE.probe), XE.probe;
      XE.probe = null, eE.P.inProbe = !0;
      try {
        XE.probe = function(EE, mE) {
          return hE(EE, (0, eE.Y)(mE.vertex), mE.fragment, eE.y, `program ${(0,eE._)(mE)}'s twin`)
        }(EE, XE)
      } finally {
        eE.P.inProbe = !1
      }
      return XE.probe && jE(EE, mE, XE.probe), XE.probe
    }

    function hE(EE, mE, XE, uE, OE) {
      const pE = [EE.createShader(eE.j.VERTEX_SHADER), EE.createShader(eE.j.FRAGMENT_SHADER)],
        lE = EE.createProgram();
      if (!lE || !pE[0] || !pE[1]) return null;
      EE.shaderSource(pE[0], mE), EE.shaderSource(pE[1], XE);
      for (const DE of pE) EE.compileShader(DE), EE.attachShader(lE, DE);
      EE.transformFeedbackVaryings(lE, [uE], eE.j.INTERLEAVED_ATTRIBS), EE.linkProgram(lE);
      for (const DE of pE) EE.deleteShader(DE);
      var UE;
      return EE.getProgramParameter(lE, eE.j.LINK_STATUS) ? lE : (JE(`decode probe: ${OE} failed to link: ${yE(null!==(UE=EE.getProgramInfoLog(lE))&&void 0!==UE?UE:"",300)}`), EE.deleteProgram(lE), null)
    }

    function jE(EE, mE, XE) {
      const uE = EE.getProgramParameter(mE, eE.j.ACTIVE_UNIFORM_BLOCKS);
      for (let UE = 0; UE < uE; UE++) {
        const uE = EE.getActiveUniformBlockName(mE, UE),
          OE = null === uE ? eE.j.INVALID_INDEX : EE.getUniformBlockIndex(XE, uE);
        OE !== eE.j.INVALID_INDEX && EE.uniformBlockBinding(XE, OE, EE.getActiveUniformBlockParameter(mE, UE, eE.j.UNIFORM_BLOCK_BINDING))
      }
      const OE = EE.getParameter(eE.j.CURRENT_PROGRAM);
      EE.useProgram(XE);
      const pE = EE.getProgramParameter(mE, eE.j.ACTIVE_UNIFORMS),
        lE = EE.getActiveUniforms(mE, [...Array(pE).keys()], eE.j.UNIFORM_BLOCK_INDEX);
      for (let UE = 0; UE < pE; UE++) {
        const uE = EE.getActiveUniform(mE, UE);
        if (!uE || -1 !== lE[UE]) continue;
        const OE = uE.name.replace(/\[0\]$/, "");
        for (let pE = 0; pE < uE.size; pE++) {
          const lE = uE.size > 1 ? `${OE}[${pE}]` : uE.name,
            UE = EE.getUniformLocation(mE, lE),
            DE = EE.getUniformLocation(XE, lE);
          UE && DE && zE(EE, DE, uE.type, EE.getUniform(mE, UE))
        }
      }
      EE.useProgram(OE)
    }

    function zE(EE, mE, XE, uE) {
      const OE = ArrayBuffer.isView(uE) ? Array.from(uE) : [Number(uE)];
      switch (XE) {
        case eE.j.FLOAT:
          return void EE.uniform1f(mE, OE[0]);
        case eE.j.FLOAT_VEC2:
          return void EE.uniform2fv(mE, OE);
        case eE.j.FLOAT_VEC3:
          return void EE.uniform3fv(mE, OE);
        case eE.j.FLOAT_VEC4:
          return void EE.uniform4fv(mE, OE);
        case eE.j.FLOAT_MAT3:
          return void EE.uniformMatrix3fv(mE, !1, OE);
        case eE.j.FLOAT_MAT4:
          return void EE.uniformMatrix4fv(mE, !1, OE);
        case eE.j.UNSIGNED_INT:
          return void EE.uniform1ui(mE, OE[0]);
        case eE.j.UNSIGNED_INT_VEC2:
          return void EE.uniform2uiv(mE, OE);
        case eE.j.UNSIGNED_INT_VEC3:
          return void EE.uniform3uiv(mE, OE);
        case eE.j.UNSIGNED_INT_VEC4:
          return void EE.uniform4uiv(mE, OE);
        case eE.j.INT_VEC2:
          return void EE.uniform2iv(mE, OE);
        case eE.j.INT_VEC3:
          return void EE.uniform3iv(mE, OE);
        case eE.j.INT_VEC4:
          return void EE.uniform4iv(mE, OE);
        default:
          EE.uniform1i(mE, OE[0])
      }
    }

    function QE(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const pE = EE.getParameter(eE.j.CURRENT_PROGRAM),
        lE = EE.getParameter(eE.j.TRANSFORM_FEEDBACK_BINDING),
        UE = EE.getParameter(eE.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        DE = EE.getParameter(eE.j.COPY_READ_BUFFER_BINDING),
        qE = EE.isEnabled(eE.j.RASTERIZER_DISCARD),
        CE = EE.createTransformFeedback(),
        IE = EE.createBuffer();
      eE.P.inProbe = !0;
      try {
        const pE = EE.getError();
        pE !== eE.j.NO_ERROR && JE(`GL error 0x${pE.toString(16)} pending before the decode probe (the renderer's)`), EE.useProgram(mE), EE.bindTransformFeedback(eE.j.TRANSFORM_FEEDBACK, CE), EE.bindBuffer(eE.j.TRANSFORM_FEEDBACK_BUFFER, IE), EE.bufferData(eE.j.TRANSFORM_FEEDBACK_BUFFER, 12 * XE, eE.j.STREAM_READ), EE.bindBufferBase(eE.j.TRANSFORM_FEEDBACK_BUFFER, 0, IE), EE.enable(eE.j.RASTERIZER_DISCARD), EE.beginTransformFeedback(eE.j.POINTS), uE(), EE.endTransformFeedback(), EE.bindBufferBase(eE.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const lE = EE.getError();
        if (lE !== eE.j.NO_ERROR) return JE(`${OE}: GL error 0x${lE.toString(16)} on the feedback draw`), null;
        const UE = new Float32Array(3 * XE);
        return EE.bindBuffer(eE.j.COPY_READ_BUFFER, IE), EE.getBufferSubData(eE.j.COPY_READ_BUFFER, 0, UE), UE
      } finally {
        qE || EE.disable(eE.j.RASTERIZER_DISCARD), EE.bindTransformFeedback(eE.j.TRANSFORM_FEEDBACK, lE), EE.bindBuffer(eE.j.TRANSFORM_FEEDBACK_BUFFER, UE), EE.bindBuffer(eE.j.COPY_READ_BUFFER, DE), EE.deleteTransformFeedback(CE), EE.deleteBuffer(IE), EE.useProgram(pE), eE.P.inProbe = !1
      }
    }

    function SE(EE, mE, XE, uE) {
      const OE = EE.getParameter(eE.j.COPY_READ_BUFFER_BINDING),
        pE = new Uint8Array(uE);
      return EE.bindBuffer(eE.j.COPY_READ_BUFFER, mE), EE.getBufferSubData(eE.j.COPY_READ_BUFFER, XE, pE), EE.bindBuffer(eE.j.COPY_READ_BUFFER, OE), pE
    }
    const iE = `#version 300 es\nlayout(location = ${eE.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      sE = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      RE = new WeakMap;

    function BE(EE, mE, XE) {
      const uE = EE.getProgramParameter(mE, eE.j.ACTIVE_UNIFORMS),
        OE = EE.getParameter(eE.j.ACTIVE_TEXTURE);
      try {
        for (let OE = 0; OE < uE; OE++) {
          const uE = EE.getActiveUniform(mE, OE);
          if ((null === uE || void 0 === uE ? void 0 : uE.type) !== eE.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const pE = EE.getUniformLocation(mE, uE.name),
            lE = pE ? EE.getUniform(mE, pE) : -1;
          if (lE < 0) continue;
          EE.activeTexture(eE.j.TEXTURE0 + lE);
          const UE = EE.getParameter(eE.j.TEXTURE_BINDING_2D);
          if (UE && eE.L.get(UE) === XE) return UE
        }
        return null
      } finally {
        EE.activeTexture(OE)
      }
    }

    function fE(EE, mE, XE, uE, OE) {
      const pE = new Uint32Array(4 * OE),
        lE = EE.getParameter(eE.j.READ_FRAMEBUFFER_BINDING),
        UE = EE.createFramebuffer();
      EE.bindFramebuffer(eE.j.READ_FRAMEBUFFER, UE), EE.framebufferTexture2D(eE.j.READ_FRAMEBUFFER, eE.j.COLOR_ATTACHMENT0, eE.j.TEXTURE_2D, mE, 0);
      try {
        let mE = 0;
        for (; mE < OE;) {
          const lE = uE + mE,
            UE = lE % XE,
            DE = Math.min(OE - mE, XE - UE);
          EE.readPixels(UE, Math.floor(lE / XE), DE, 1, eE.j.RGBA_INTEGER, eE.j.UNSIGNED_INT, pE.subarray(4 * mE, 4 * (mE + DE))), mE += DE
        }
      } finally {
        EE.bindFramebuffer(eE.j.READ_FRAMEBUFFER, lE), EE.deleteFramebuffer(UE)
      }
      return pE
    }

    function KE(EE, mE, XE) {
      let uE = 0,
        OE = 0;
      for (let DE = 0; DE < mE.bytes.length; DE += eE.n) {
        uE++;
        const EE = Math.min(DE + eE.n, mE.bytes.length);
        LE(mE.bytes.subarray(DE, EE)) !== LE(XE.subarray(DE, EE)) && OE++
      }
      const pE = `${EE} ${mE.bytes.length} B cpu ${LE(mE.bytes).toString(16)} gpu ${LE(XE).toString(16)}, ${OE}/${uE} blocks differ${mE.missed?`, ${mE.missed} GPU-side writes uncopied`:""}`;
      if (0 === OE) return pE;
      const {
        count: lE,
        offsets: UE
      } = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const uE = Math.min(EE.length, mE.length);
        let OE = Math.abs(EE.length - mE.length);
        const pE = [];
        for (let lE = 0; lE < uE; lE++) EE[lE] !== mE[lE] && (OE++, pE.length < XE && pE.push(lE));
        return {
          count: OE,
          offsets: pE
        }
      }(mE.bytes, XE);
      return TE([`${pE}: ${lE} bytes differ`, ...UE.map((EE => `  +${EE}: cpu ${ME(mE.bytes,EE)} | gpu ${ME(XE,EE)}`))].join("\n")), `${pE}: ${lE} bytes differ, first at ${UE.join(", ")} (context in the saved file)`
    }

    function gE(EE) {
      if (0 === EE.vertices.length) return void JE(`decode probe (${EE.reason}): no terrain draw probed (${EE.draws.length} seen)`);
      const mE = function(EE) {
          const mE = new Map;
          for (const uE of EE) {
            const EE = mE.get(uE.group);
            EE ? EE.push(uE) : mE.set(uE.group, [uE])
          }
          const XE = {
            vertices: EE.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [uE, OE] of mE) {
            const EE = new Map,
              mE = OE.map((mE => {
                const XE = CE(mE.record, mE.slot),
                  uE = [mE.gpu[0] - XE[0], mE.gpu[1] - XE[1], mE.gpu[2] - XE[2]],
                  OE = uE.map((EE => Math.round(64 * EE))).join(","),
                  pE = EE.get(OE);
                return pE ? pE.count++ : EE.set(OE, {
                  count: 1,
                  offset: uE
                }), XE
              }));
            let pE = [0, 0, 0],
              lE = 0;
            for (const XE of EE.values()) XE.count > lE && (lE = XE.count, pE = XE.offset);
            XE.translations.set(uE, pE), OE.forEach(((EE, uE) => {
              var OE;
              const lE = [mE[uE][0] + pE[0], mE[uE][1] + pE[1], mE[uE][2] + pE[2]];
              if (lE.every(((mE, XE) => {
                  return uE = EE.gpu[XE], OE = mE, Math.abs(uE - OE) <= Math.max(.001, 1e-6 * Math.abs(OE));
                  var uE, OE
                }))) return;
              XE.mismatches++, XE.byDirection[UE(EE.record[2])]++, XE.byDiagonal[DE(EE.record[2])]++;
              const qE = IE(EE.record);
              XE.byBand[qE] = (null !== (OE = XE.byBand[qE]) && void 0 !== OE ? OE : 0) + 1, XE.first.length < cE && XE.first.push({
                ...EE,
                expected: lE
              })
            }))
          }
          return XE
        }(EE.vertices),
        XE = mE.byDirection.map(((EE, mE) => EE ? `${lE[mE]} ${EE}` : "")).filter(Boolean).join(" "),
        uE = Object.entries(mE.byBand).map((EE => {
          let [mE, XE] = EE;
          return `${mE}: ${XE}`
        })).join(" ");
      if (JE(`decode probe (${EE.reason}): ${mE.mismatches}/${mE.vertices} vertices differ from the CPU decode over ${EE.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (mE.mismatches ? ` by direction [${XE}] diagonal [0: ${mE.byDiagonal[0]} 1: ${mE.byDiagonal[1]}] extent [${uE}]` : "")), EE.fed.records > 0 || EE.fed.failed > 0) {
        JE(`decode probe input: ${EE.fed.differing}/${EE.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (EE.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (EE.fed.failed ? `; the feed failed on ${EE.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const mE of EE.fed.first) JE(`  ${mE}`)
      }
      for (const OE of mE.first) {
        const [EE, mE, XE] = OE.record;
        JE(`  mismatch part ${OE.group} r0 ${EE.toString(16)} r1 ${mE.toString(16)} r2 ${XE.toString(16)} slot ${OE.slot} (${lE[UE(XE)]}): expected ${OE.expected.map(xE).join(",")} gpu ${OE.gpu.map(xE).join(",")}`)
      }
      TE(`decode probe translations: ${[...mE.translations].map((EE=>{let[mE,XE]=EE;return`${mE}: ${XE.map(xE).join(",")}`})).join("; ")}`)
    }

    function WE(EE) {
      return EE.toString(16)
    }

    function xE(EE) {
      return Number.isInteger(EE) ? String(EE) : EE.toFixed(3)
    }

    function NE(EE) {
      return null !== eE.P.pendingCheck ? Promise.resolve() : new Promise((mE => {
        let XE = !1;
        const uE = {
          reason: EE,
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
        eE.P.pendingCheck = uE;
        const OE = () => {
            eE.P.pendingCheck = null;
            try {
              ! function(EE) {
                JE(`draw ranges (${EE.reason}): ${EE.terrainDraws} terrain draws in the frame, the first ${EE.draws.length} here`);
                for (const mE of EE.draws) {
                  const EE = mE.Dc.slice(0, 8).map((EE => {
                      let [mE, XE] = EE;
                      return `${mE}+${XE}`
                    })).join(" "),
                    XE = mE.Dc.length > 8 ? ` (+${mE.Dc.length-8} ranges)` : "";
                  JE(`  ${(0,eE._)(mE.program)} ${mE.program.terrain} ${mE.call} ${EE}${XE} x${mE.instances}${mE.group>=0?` part ${mE.group} chunk ${mE.chunk}`:""} | ${mE.attributes.join(" | ")}`)
                }
              }(uE), gE(uE);
              uE.draws.some((EE => "undefined" !== typeof WebGL2RenderingContext && EE.gl instanceof WebGL2RenderingContext)) || 0 === uE.draws.length ? function(EE) {
                const mE = [],
                  XE = new Map;
                for (const uE of EE)
                  if ("undefined" !== typeof WebGL2RenderingContext && uE.gl instanceof WebGL2RenderingContext)
                    for (const EE of uE.pages) XE.set("buf" === EE.kind ? EE.buffer : EE.texture, {
                      page: EE,
                      gl: uE.gl
                    });
                for (const [uE, {
                    page: OE,
                    gl: pE
                  }] of XE) {
                  const EE = eE.ab.get(uE);
                  if (!EE) {
                    mE.push(`${OE.kind}#${(0,eE.S)(uE)}: no CPU copy (${eE.P.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === OE.kind) {
                    mE.push(KE(`buf#${EE.id}`, EE, SE(pE, OE.buffer, 0, EE.bytes.length)));
                    continue
                  }
                  const XE = fE(pE, OE.texture, EE.width, 0, EE.width * EE.height),
                    lE = 16 === EE.texelBytes ? new Uint8Array(XE.buffer) : new Uint8Array(new Uint16Array(XE).buffer);
                  mE.push(KE(`tex#${EE.id} (${16===EE.texelBytes?"records":"light"})`, EE, lE))
                }
                for (const uE of mE) JE(`page readback ${uE}`)
              }(uE.draws) : JE("page readback: none on WebGL1 (no buffer readback)")
            } catch (EE) {
              JE(`check failed: ${String(EE)}`)
            }
            mE()
          },
          pE = () => {
            if (uE.draws.length > 0 && !XE) return XE = !0, void setTimeout(OE, 0);
            XE || requestAnimationFrame(pE)
          };
        requestAnimationFrame(pE), setTimeout((() => {
          XE || (XE = !0, OE())
        }), 5e3)
      }))
    }
    var FE = XE(7623);
    let wE = !1;
    const GE = new WeakMap,
      vE = new WeakMap,
      nE = new WeakMap,
      VE = {
        gl: 0,
        lost: 0
      };
    let YE = {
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
      kE = {
        buffer: 0,
        texture: 0
      },
      rE = 0;

    function ZE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (EE instanceof ArrayBuffer) return new Uint8Array(EE, mE, XE || void 0);
      if (!ArrayBuffer.isView(EE)) return null;
      const uE = "BYTES_PER_ELEMENT" in EE ? EE.BYTES_PER_ELEMENT : 1,
        OE = EE.byteOffset + mE * uE,
        pE = XE ? XE * uE : EE.byteLength - mE * uE;
      return new Uint8Array(EE.buffer, OE, Math.max(0, pE))
    }

    function dE(EE, mE) {
      const XE = function(EE) {
        switch (EE) {
          case eE.j.ARRAY_BUFFER:
            return eE.j.ARRAY_BUFFER_BINDING;
          case eE.j.ELEMENT_ARRAY_BUFFER:
            return eE.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case eE.j.COPY_READ_BUFFER:
            return eE.j.COPY_READ_BUFFER_BINDING;
          case eE.j.COPY_WRITE_BUFFER:
            return eE.j.COPY_WRITE_BUFFER_BINDING;
          case eE.j.UNIFORM_BUFFER:
            return eE.j.UNIFORM_BUFFER_BINDING;
          case eE.j.PIXEL_UNPACK_BUFFER:
            return eE.j.PIXEL_UNPACK_BUFFER_BINDING;
          case eE.j.TRANSFORM_FEEDBACK_BUFFER:
            return eE.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(mE);
      return XE ? EE.getParameter(XE) : null
    }

    function aE(EE) {
      const mE = eE.ab.get(EE);
      mE && (eE.P.shadowBytes -= mE.bytes.length, eE.ab.delete(EE))
    }

    function tE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      aE(EE), eE.P.shadowBytes + mE > eE.J ? eE.P.uncopied++ : (eE.P.shadowBytes += mE, eE.ab.set(EE, {
        id: (0, eE.S)(EE),
        bytes: new Uint8Array(mE),
        width: XE,
        height: uE,
        texelBytes: OE,
        missed: 0
      }))
    }

    function Em(EE, mE) {
      for (const XE of ["deleteBuffer", "deleteTexture"])(0, FE.k)(EE, XE, (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return XE[0] && aE(XE[0]), (0, FE.i)(EE, this, XE)
      }));
      (0, FE.k)(EE, "shaderSource", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return XE[0] && "string" === typeof XE[1] && GE.set(XE[0], XE[1]), (0, FE.i)(EE, this, XE)
      })), (0, FE.k)(EE, "attachShader", (EE => function() {
        for (var mE, XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
        const pE = uE[0],
          lE = null !== (mE = vE.get(pE)) && void 0 !== mE ? mE : [];
        return lE.push(uE[1]), vE.set(pE, lE), (0, FE.i)(EE, this, uE)
      })), (0, FE.k)(EE, "linkProgram", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        return eE.P.inProbe || function(EE, mE) {
          var XE, uE, OE;
          "undefined" !== typeof HTMLCanvasElement && EE.canvas instanceof HTMLCanvasElement && function(EE) {
            if (lm.has(EE)) return;
            lm.add(EE);
            for (const mE of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) EE.addEventListener(mE, (EE => {
              VE.lost < FE.c && (VE.lost++, JE(`${mE}${"statusMessage"in EE?`: ${String(EE.statusMessage)}`:""}`))
            }))
          }(EE.canvas);
          eE.P.context ??= EE;
          const pE = null !== (XE = vE.get(mE)) && void 0 !== XE ? XE : [];
          let lE = "",
            UE = "";
          for (const CE of pE) {
            var DE;
            const EE = null !== (DE = GE.get(CE)) && void 0 !== DE ? DE : "";
            /\bgl_Position\b/.test(EE) ? lE = EE : UE = EE
          }
          const qE = {
            id: (0, eE.S)(mE),
            name: null !== (uE = null === (OE = eE.D.exec(lE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== uE ? uE : null,
            gl: EE,
            vertex: lE,
            fragment: UE,
            terrain: Xm(lE),
            checked: !1,
            firstDraw: !1
          };
          if (nE.set(mE, qE), eE.U.push([mE, qE]), null !== qE.terrain) {
            const mE = pE.map((mE => {
              var XE;
              return null !== (XE = EE.getShaderInfoLog(mE)) && void 0 !== XE ? XE : ""
            })).filter((EE => "" !== EE.trim()));
            mE.length > 0 && TE(`program ${(0,eE._)(qE)} (${qE.terrain}) shader logs:\n${yE(mE.join("\n"))}`)
          }
        }(this, XE[0]), OE
      })), (0, FE.k)(EE, "bufferData", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        if (!eE.P.inProbe) {
          const EE = dE(this, XE[0]);
          if (EE) {
            var pE, lE, UE;
            const mE = "number" === typeof XE[1] ? null : ZE(XE[1], null !== (pE = XE[3]) && void 0 !== pE ? pE : 0, null !== (lE = XE[4]) && void 0 !== lE ? lE : 0);
            var DE;
            if (tE(EE, "number" === typeof XE[1] ? XE[1] : null !== (UE = null === mE || void 0 === mE ? void 0 : mE.length) && void 0 !== UE ? UE : 0), mE) null === (DE = eE.ab.get(EE)) || void 0 === DE || DE.bytes.set(mE)
          }
        }
        return OE
      })), (0, FE.k)(EE, "bufferSubData", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        if (!eE.P.inProbe) {
          var pE, lE;
          const EE = dE(this, XE[0]),
            mE = EE ? eE.ab.get(EE) : void 0,
            uE = ZE(XE[2], null !== (pE = XE[3]) && void 0 !== pE ? pE : 0, null !== (lE = XE[4]) && void 0 !== lE ? lE : 0);
          if (mE && uE) {
            const EE = XE[1];
            mE.bytes.set(uE.subarray(0, Math.max(0, mE.bytes.length - EE)), EE), mm("buffer", mE, EE, uE.length)
          }
        }
        return OE
      })), mE && ((0, FE.k)(EE, "copyBufferSubData", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        if (!eE.P.inProbe) {
          const [EE, mE, uE, OE, pE] = XE, lE = dE(this, EE), UE = dE(this, mE), DE = lE ? eE.ab.get(lE) : void 0, qE = UE ? eE.ab.get(UE) : void 0;
          qE && (DE ? qE.bytes.set(DE.bytes.slice(uE, uE + pE), OE) : qE.missed++)
        }
        return OE
      })), (0, FE.k)(EE, "texStorage2D", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE),
          [, , pE, lE, UE] = XE;
        if (!eE.P.inProbe && (pE === eE.j.RGBA32UI || pE === eE.j.RGBA16UI)) {
          const EE = this.getParameter(eE.j.TEXTURE_BINDING_2D),
            mE = pE === eE.j.RGBA32UI ? 16 : 8;
          EE && (eE.L.set(EE, mE), tE(EE, lE * UE * mE, lE, UE, mE))
        }
        return OE
      })), (0, FE.k)(EE, "texSubImage2D", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        return !eE.P.inProbe && XE.length >= 9 && XE[0] === eE.j.TEXTURE_2D && 0 === XE[1] && function(EE, mE) {
          var XE;
          const uE = EE.getParameter(eE.j.TEXTURE_BINDING_2D),
            OE = uE ? eE.ab.get(uE) : void 0;
          if (!OE) return;
          const [, , pE, lE, UE, DE] = mE;
          let qE = ZE(mE[8], null !== (XE = mE[9]) && void 0 !== XE ? XE : 0);
          if (null === qE && "number" === typeof mE[8]) {
            const XE = dE(EE, eE.j.PIXEL_UNPACK_BUFFER),
              uE = XE ? eE.ab.get(XE) : void 0;
            qE = uE ? uE.bytes.subarray(mE[8]) : null
          }
          if (null === qE) return void OE.missed++;
          const CE = EE.getParameter(eE.j.UNPACK_ROW_LENGTH) || UE,
            IE = EE.getParameter(eE.j.UNPACK_SKIP_ROWS),
            cE = EE.getParameter(eE.j.UNPACK_SKIP_PIXELS),
            LE = OE.texelBytes;
          for (let ME = 0; ME < DE; ME++) {
            const EE = ((IE + ME) * CE + cE) * LE,
              mE = ((lE + ME) * OE.width + pE) * LE;
            OE.bytes.set(qE.subarray(EE, EE + UE * LE), mE)
          }
          mm("texture", OE, (lE * OE.width + pE) * LE, UE * DE * LE)
        }(this, XE), OE
      })), (0, FE.k)(EE, "copyTexSubImage2D", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = XE[0] === eE.j.TEXTURE_2D ? this.getParameter(eE.j.TEXTURE_BINDING_2D) : null,
          pE = OE ? eE.ab.get(OE) : void 0;
        return pE && pE.missed++, (0, FE.i)(EE, this, XE)
      })));
      for (const XE of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, FE.k)(EE, XE, (EE => function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        const pE = (0, FE.i)(EE, this, uE);
        return eE.P.inProbe || Om(this, XE, uE), pE
      }));
      (0, FE.k)(EE, "getExtension", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        const OE = (0, FE.i)(EE, this, XE);
        return OE && "object" === typeof OE && function(EE, mE, XE) {
          const uE = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(mE in uE) || XE.bloxdRenderDebug) return;
          XE.bloxdRenderDebug = !0;
          for (const OE of uE[mE]) {
            const mE = XE[OE];
            "function" === typeof mE && (XE[OE] = function() {
              for (var uE = arguments.length, pE = new Array(uE), lE = 0; lE < uE; lE++) pE[lE] = arguments[lE];
              const UE = (0, FE.i)(mE, XE, pE);
              return eE.P.inProbe || Om(EE, OE, pE), UE
            })
          }
        }(this, XE[0], OE), OE
      }))
    }

    function mm(EE, mE, XE, uE) {
      kE[EE] += uE, rE < 32 && mE.bytes.length >= 1 << 20 && (rE++, TE(`upload ${EE} #${mE.id} +${XE} ${uE} B`))
    }

    function Xm(EE) {
      if (!EE.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(EE) || /in uvec3 _p2vs_location0\b/.test(EE) ? "inst" : "tex"
    }

    function um(EE, mE, XE) {
      var uE;
      if (XE.checked) return;
      XE.checked = !0;
      const OE = EE.getProgramParameter(mE, eE.j.LINK_STATUS),
        pE = (null !== (uE = EE.getProgramInfoLog(mE)) && void 0 !== uE ? uE : "").trim();
      var lE;
      null === XE.terrain && OE || (JE(`program ${(0,eE._)(XE)} ${null!==(lE=XE.terrain)&&void 0!==lE?lE:"other"} link ${OE?"ok":"FAILED"}${pE?`: ${yE(pE,300)}`:""}`), pE && TE(`program ${(0,eE._)(XE)} link log:\n${yE(pE)}`))
    }

    function Om(EE, mE, XE) {
      var uE;
      const OE = EE.getParameter(eE.j.CURRENT_PROGRAM),
        pE = OE ? nE.get(OE) : void 0;
      if (!OE || !pE) return;
      const lE = null !== (uE = pE.terrain) && void 0 !== uE ? uE : "other",
        {
          Dc: UE,
          instances: DE
        } = function(EE, mE) {
          switch (EE) {
            case "drawArrays":
              return {
                Dc: [
                  [mE[1], mE[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Dc: [
                  [mE[1], mE[2]]
                ], instances: mE[3]
              };
            case "drawElements":
              return {
                Dc: [
                  [0, mE[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Dc: [
                  [0, mE[1]]
                ], instances: mE[4]
              };
            case "multiDrawArraysWEBGL": {
              const EE = mE[1],
                XE = mE[3],
                uE = mE[2],
                OE = mE[4],
                pE = [];
              for (let lE = 0; lE < mE[5]; lE++) pE.push([EE[uE + lE], XE[OE + lE]]);
              return {
                Dc: pE,
                instances: 1
              }
            }
            default:
              return {
                Dc: [], instances: 0
              }
          }
        }(mE, XE),
        qE = "inst" === pE.terrain ? DE : UE.reduce(((EE, mE) => {
          let [, XE] = mE;
          return EE + XE
        }), 0) / 6;
      if (YE[lE].draws++, YE[lE].faces += qE, null === pE.terrain) return;
      if (eE.P.context = EE, !pE.firstDraw) {
        pE.firstDraw = !0, um(EE, OE, pE), pm || (pm = !0, JE(function(EE) {
          var mE;
          const XE = EE.getParameter(eE.j.DEPTH_FUNC),
            uE = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let OE = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in EE && EE.getParameter(eE.j.DRAW_FRAMEBUFFER_BINDING)) {
            const mE = EE;
            OE = mE.getFramebufferAttachmentParameter(eE.j.DRAW_FRAMEBUFFER, eE.j.DEPTH_ATTACHMENT, eE.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(mE.getFramebufferAttachmentParameter(eE.j.DRAW_FRAMEBUFFER,eE.j.DEPTH_ATTACHMENT,eE.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(mE.getFramebufferAttachmentParameter(eE.j.DRAW_FRAMEBUFFER,eE.j.DEPTH_ATTACHMENT,eE.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const pE = EE.getParameter(eE.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(mE=uE[XE])&&void 0!==mE?mE:`0x${XE.toString(16)}`} clear ${pE}${516===XE||518===XE?" (reverse-Z)":""}, samples ${String(EE.getParameter(eE.j.SAMPLES))}, ${OE}`
        }(EE)));
        const XE = EE.getError();
        XE !== eE.j.NO_ERROR && VE.gl < FE.c && (VE.gl++, JE(`GL error 0x${XE.toString(16)} after program ${(0,eE._)(pE)}'s first terrain draw (${mE})`))
      }
      const CE = eE.P.pendingCheck;
      null !== CE && (CE.terrainDraws++, CE.draws.length < FE.g && bE(EE, OE, pE, mE, UE, DE))
    }
    let pm = !1;
    const lm = new WeakSet;
    var Um = XE(6978),
      Dm = XE(7634);
    const qm = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Cm = !1;
    const Im = new WeakSet,
      cm = new WeakMap,
      Lm = new WeakMap,
      Mm = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let em = 0,
      Am = !1,
      Pm = null,
      om = {
        draws: 0,
        faces: 0
      };

    function Jm(EE) {
      const mE = globalThis[EE];
      return null === mE || void 0 === mE ? void 0 : mE.prototype
    }

    function Tm(EE) {
      return EE && "function" === typeof EE[Symbol.iterator] ? [...EE].sort().join(" ") : ""
    }

    function ym(EE, mE) {
      const XE = null !== EE && void 0 !== EE ? EE : {},
        uE = null !== mE && void 0 !== mE ? mE : Object.keys(Object.getPrototypeOf(XE)).concat(Object.keys(XE));
      return [...new Set(uE)].filter((EE => "number" === typeof XE[EE])).map((EE => `${EE} ${String(XE[EE])}`)).join(", ")
    }

    function bm(EE, mE) {
      var XE;
      const uE = null !== (XE = mE.vertex) && void 0 !== XE ? XE : {};
      if (uE.module && Im.has(uE.module)) {
        var OE;
        const XE = String(null !== (OE = uE.entryPoint) && void 0 !== OE ? OE : "");
        if (XE.startsWith("vs_packed") && cm.set(EE, XE), !Am) {
          var pE, lE, UE, DE, qE;
          Am = !0;
          const EE = null !== (pE = mE.depthStencil) && void 0 !== pE ? pE : {},
            uE = null !== (lE = mE.multisample) && void 0 !== lE ? lE : {},
            OE = String(null !== (UE = EE.depthCompare) && void 0 !== UE ? UE : "");
          JE(`WebGPU terrain pipeline ${XE}: depth ${String(null!==(DE=EE.format)&&void 0!==DE?DE:"none")} ${OE}${OE.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(qE=uE.count)&&void 0!==qE?qE:1)}`)
        }
      }
    }

    function Hm(EE) {
      (0, FE.k)(EE, "setPipeline", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return Lm.set(this, XE[0]), (0, FE.i)(EE, this, XE)
      }));
      for (const mE of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, FE.k)(EE, mE, (EE => function() {
        const XE = Lm.get(this),
          uE = XE ? cm.get(XE) : void 0;
        for (var OE = arguments.length, pE = new Array(OE), lE = 0; lE < OE; lE++) pE[lE] = arguments[lE];
        return void 0 !== uE && hm(mE, uE, pE), (0, FE.i)(EE, this, pE)
      }))
    }

    function hm(EE, mE, XE) {
      var uE;
      (om.draws++, "draw" === EE || "drawIndexed" === EE) && (om.faces += XE[0] * (null !== (uE = XE[1]) && void 0 !== uE ? uE : 1) / 6);
      if (null !== Pm && Pm.length < FE.g) {
        const uE = ("draw" === EE ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === EE ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((mE, uE) => {
          const OE = EE.endsWith("Indirect") ? XE[1] : XE[uE];
          return `${mE} ${String(null!==OE&&void 0!==OE?OE:"instances"===mE?1:0)}`
        }));
        Pm.push(`  ${mE} ${EE} ${uE.join(" ")}`)
      }
    }

    function jm() {
      if (Cm || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Cm = !0, (0, FE.k)(Jm("GPU"), "requestAdapter", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return (0, FE.i)(EE, this, XE).then((EE => {
          var mE;
          EE ? function(EE) {
            var mE;
            const XE = null !== (mE = EE.info) && void 0 !== mE ? mE : {};
            JE(`WebGPU adapter ${["vendor","architecture","device","description"].map((EE=>{var mE;return`${EE} "${String(null!==(mE=XE[EE])&&void 0!==mE?mE:"")}"`})).join(" ")}${EE.isFallbackAdapter?" (fallback)":""}`), JE(`WebGPU adapter features ${Tm(EE.features)}`), JE(`WebGPU adapter limits ${ym(EE.limits,qm)}`), TE(`WebGPU adapter all limits ${ym(EE.limits,null)}`)
          }(EE) : JE(`WebGPU requestAdapter(${JSON.stringify(null!==(mE=XE[0])&&void 0!==mE?mE:{})}) gave none`);
          return EE
        }))
      })), (0, FE.k)(Jm("GPUAdapter"), "requestDevice", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return (0, FE.i)(EE, this, XE).then((EE => (function(EE) {
          JE(`WebGPU device features ${Tm(EE.features)}`), JE(`WebGPU device limits ${ym(EE.limits,qm)}`), EE.addEventListener("uncapturederror", (EE => {
            if (Mm.uncaptured < FE.c) {
              var mE, XE, uE;
              Mm.uncaptured++;
              const OE = EE.error;
              JE(`WebGPU uncaptured ${null!==(mE=null===OE||void 0===OE||null===(XE=OE.constructor)||void 0===XE?void 0:XE.name)&&void 0!==mE?mE:"error"}: ${yE(String(null!==(uE=null===OE||void 0===OE?void 0:OE.message)&&void 0!==uE?uE:""),600)}`)
            }
          }));
          const mE = EE.lost;
          null === mE || void 0 === mE || mE.then((EE => {
            var mE;
            JE(`WebGPU device lost (${String(EE.reason)}): ${yE(String(null!==(mE=EE.message)&&void 0!==mE?mE:""),600)}`)
          }))
        }(EE), EE)), (EE => {
          throw JE(`WebGPU requestDevice failed: ${String(EE)}`), EE
        }))
      }));
      const EE = Jm("GPUDevice");
      (0, FE.k)(EE, "createShaderModule", (EE => function() {
        for (var mE, XE, uE = arguments.length, OE = new Array(uE), pE = 0; pE < uE; pE++) OE[pE] = arguments[pE];
        const lE = (0, FE.i)(EE, this, OE);
        return function(EE, mE) {
          const XE = mE.includes("decodeQuad");
          XE && Im.add(EE);
          const uE = EE.getCompilationInfo;
          null === uE || void 0 === uE || uE.call(EE).then((EE => {
            if (0 === EE.messages.length && !XE) return;
            const mE = {};
            for (const XE of EE.messages) {
              var uE;
              mE[String(XE.type)] = (null !== (uE = mE[String(XE.type)]) && void 0 !== uE ? uE : 0) + 1
            }
            const OE = EE.messages.map((EE => `${String(EE.type)} ${String(EE.lineNum)}:${String(EE.linePos)} ${String(EE.message)}`)).join("\n");
            Mm.compile < FE.c && (Mm.compile++, JE(`WebGPU ${XE?"terrain ":""}shader module compiled: ${JSON.stringify(mE)}${OE?` first: ${yE(OE.split("\n")[0],300)}`:""}`)), OE && TE(`WebGPU shader module messages:\n${yE(OE)}`)
          }))
        }(lE, String(null !== (mE = (null !== (XE = OE[0]) && void 0 !== XE ? XE : {}).code) && void 0 !== mE ? mE : "")), lE
      })), (0, FE.k)(EE, "createRenderPipeline", (EE => function() {
        for (var mE, XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
        const pE = (0, FE.i)(EE, this, uE);
        return bm(pE, null !== (mE = uE[0]) && void 0 !== mE ? mE : {}), pE
      })), (0, FE.k)(EE, "createRenderPipelineAsync", (EE => function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return (0, FE.i)(EE, this, XE).then((EE => {
          var mE;
          return bm(EE, null !== (mE = XE[0]) && void 0 !== mE ? mE : {}), EE
        }), (EE => {
          var mE;
          throw function(EE, mE) {
            var XE, uE, OE;
            if (Mm.rejected >= FE.c) return;
            Mm.rejected++;
            const {
              reason: pE,
              message: lE
            } = null !== mE && void 0 !== mE ? mE : {}, UE = String(null !== (XE = (null !== (uE = EE.vertex) && void 0 !== uE ? uE : {}).entryPoint) && void 0 !== XE ? XE : "");
            JE(`WebGPU pipeline "${String(null!==(OE=EE.label)&&void 0!==OE?OE:"")}" ${UE} rejected (${String(null!==pE&&void 0!==pE?pE:"no reason")}): ${yE(String(null!==lE&&void 0!==lE?lE:mE),600)}`)
          }(null !== (mE = XE[0]) && void 0 !== mE ? mE : {}, EE), EE
        }))
      })), (0, FE.k)(Jm("GPUCanvasContext"), "configure", (EE => function() {
        for (var mE, XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
        const pE = null !== (mE = uE[0]) && void 0 !== mE ? mE : {};
        var lE, UE;
        em++ < 3 && JE(`WebGPU canvas ${String(pE.format)} ${String(null!==(lE=pE.colorSpace)&&void 0!==lE?lE:"srgb")} alpha ${String(null!==(UE=pE.alphaMode)&&void 0!==UE?UE:"opaque")}`);
        return (0, FE.i)(EE, this, uE)
      })), Hm(Jm("GPURenderPassEncoder")), Hm(Jm("GPURenderBundleEncoder"))
    }
    const zm = 1e4,
      Qm = 6e4,
      Sm = 5e3,
      im = 3e3,
      sm = 100;
    let Rm = null,
      Bm = !1,
      fm = {
        ...Um.c
      },
      Km = !1,
      gm = null,
      Wm = 0,
      xm = () => {};
    const Nm = new Promise((EE => {
      xm = EE
    }));

    function Fm() {
      var EE;
      Bm || (Bm = !0, fm = Object.assign(window.bloxdRenderDebug ??= {
        ...Um.c
      }, {
        faceCull: "0" === (0, pE.g)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (EE = (0, pE.g)("adrenoProbe")) && void 0 !== EE ? EE : ""
      }), JE("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), wE || "undefined" === typeof window || (wE = !0, "undefined" !== typeof WebGL2RenderingContext && Em(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Em(WebGLRenderingContext.prototype, !1)), jm(), (0, pE.c)("renderProbe", (() => {
        km("console")
      })), Vm(), setInterval(Zm, Sm))
    }

    function wm(EE) {
      var mE, XE;
      Fm(), Rm = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.backend) && void 0 !== mE ? mE : null;
      const uE = `, renderer param ${null!==(XE=(0,pE.g)("renderer"))&&void 0!==XE?XE:"none"}, faceCull ${"0"===fm.faceCull?"off (whole parts)":"on"}, adrenoProbe ${fm.adrenoProbe||"none"}`;
      JE(`${(0,Dm.c)(EE)}${null===EE?"":uE}`)
    }

    function Gm() {
      const EE = performance.now(),
        mE = nm(Nm, zm, Qm).then((mE => km(`${Math.round((performance.now()-EE)/1e3)} s after playable${mE?"":", no terrain drawn yet"}`)));
      (0, OE.b)(JE, (async () => {
        await mE, await gm
      }))
    }
    async function nm(EE, mE, XE) {
      const OE = (0, uE.b)(XE).then((() => !1));
      return await (0, uE.b)(mE), Promise.race([EE.then((() => !0)), OE])
    }

    function Vm() {
      requestAnimationFrame((() => {
        Wm++, Vm()
      }))
    }

    function Ym() {
      var EE, mE, XE;
      if (Km) return;
      (Km = !0, JE(`renderer caps ${null!==(EE=fm.caps)&&void 0!==EE?EE:"(not noted)"}; terrain fetch ${null!==(mE=fm.fetch)&&void 0!==mE?mE:"(not noted)"}`), fm.adrenoProbe) && JE(`adrenoProbe ${fm.adrenoProbe} asked; in force (storage fetch only): ${null!==(XE=fm.probe)&&void 0!==XE?XE:"(not noted)"}`);
      const uE = eE.P.context;
      if (uE) {
        for (const EE of function(EE) {
            var mE;
            const XE = [],
              uE = EE.getExtension("WEBGL_debug_renderer_info"),
              OE = uE ? EE.getParameter(uE.UNMASKED_VENDOR_WEBGL) : "(masked)",
              pE = uE ? EE.getParameter(uE.UNMASKED_RENDERER_WEBGL) : "(masked)";
            XE.push(`GL ${String(EE.getParameter(EE.VERSION))} | ${String(EE.getParameter(EE.SHADING_LANGUAGE_VERSION))} | ${String(EE.getParameter(EE.VENDOR))} / ${String(EE.getParameter(EE.RENDERER))}`), XE.push(`GL unmasked ${OE} / ${pE}`);
            const lE = [
              ["MAX_TEXTURE_SIZE", EE.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", EE.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", EE.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", EE.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", EE.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", EE.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", EE.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in EE && lE.push(["MAX_UNIFORM_BLOCK_SIZE", EE.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", EE.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", EE.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", EE.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), XE.push(`GL limits ${lE.map((mE=>{let[XE,uE]=mE;return`${XE} ${String(EE.getParameter(uE))}`})).join(", ")}`);
            const UE = (mE, XE) => {
              const uE = EE.getShaderPrecisionFormat(mE, EE.HIGH_FLOAT),
                OE = EE.getShaderPrecisionFormat(mE, EE.HIGH_INT);
              return `${XE} highp float ${uE?`${uE.rangeMin}/${uE.rangeMax}/${uE.precision}`:"?"} int ${OE?`${OE.rangeMin}/${OE.rangeMax}/${OE.precision}`:"?"}`
            };
            XE.push(`GL precision ${UE(EE.VERTEX_SHADER,"VS")}, ${UE(EE.FRAGMENT_SHADER,"FS")}`);
            const DE = EE.getContextAttributes();
            return XE.push(`GL context ${JSON.stringify(DE)} drawingBuffer ${EE.drawingBufferWidth}x${EE.drawingBufferHeight}${"drawingBufferFormat"in EE?` format 0x${Number(EE.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in EE?` ${String(EE.drawingBufferColorSpace)}`:""}`), XE.push(`GL extensions ${(null!==(mE=EE.getSupportedExtensions())&&void 0!==mE?mE:[]).join(" ")}`), XE
          }(uE)) JE(EE);
        ! function() {
          if (!eE.P.context) return;
          let EE = 0,
            mE = 0;
          for (const [XE, uE] of eE.U) !uE.gl.isContextLost() && uE.gl.isProgram(XE) && (mE++, um(uE.gl, XE, uE), null !== uE.terrain && EE++);
          JE(`programs: ${mE} live of ${eE.U.length} linked, ${EE} packed terrain; CPU page copies ${Math.round(eE.P.shadowBytes/1048576)} MiB (${eE.P.uncopied} over budget)`)
        }()
      }
    }

    function km(EE) {
      return gm ??= async function(EE) {
        Ym(), "webgpu" === Rm ? (rm(), "1" === fm.slotCheck && JE("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), fm.slotCheck = "1", await
          function(EE) {
            if (null !== Pm) return Promise.resolve();
            const mE = [];
            return Pm = mE, new Promise((XE => {
              setTimeout((() => {
                Pm = null, JE(`WebGPU draw ranges (${EE}): ${mE.length} terrain draws recorded in a second (first ${FE.g}; bundles replay without new ones)`);
                for (const EE of mE) JE(EE);
                XE()
              }), 1e3)
            }))
          }(EE), await async function() {
            if (await (0, Um.e)(fm, "slotCheck", ["1"], im, sm), "1" === fm.slotCheck) return void JE(`slot check: no answer in ${im} ms (only the storage fetch has one; a later answer logs on its own)`);
            rm()
          }()) : await NE(EE);
        JE(`check (${EE}) done: bloxdDebug.save() downloads it all`)
      }(EE).catch((mE => {
        JE(`check (${EE}) failed: ${String(mE)}`)
      })).finally((() => {
        gm = null
      })), gm
    }

    function rm() {
      void 0 !== fm.slotCheck && "1" !== fm.slotCheck && (JE(fm.slotCheck), delete fm.slotCheck)
    }

    function Zm() {
      const EE = EE => Wm ? (EE / Wm).toFixed(1) : "0",
        mE = function() {
          const EE = om;
          return om = {
            draws: 0,
            faces: 0
          }, EE
        }(),
        XE = function() {
          const EE = YE;
          return YE = {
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
          }, EE
        }(),
        uE = function() {
          const EE = kE;
          return kE = {
            buffer: 0,
            texture: 0
          }, EE
        }();
      rm(), ("webgpu" === Rm ? mE.draws : XE.inst.draws + XE.tex.draws) > 0 && xm();
      const OE = "webgpu" === Rm ? [`terrain ${EE(mE.draws)} draws ${EE(mE.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((EE => XE[EE].draws > 0)).map((mE => `${mE} ${EE(XE[mE].draws)} draws ${EE(XE[mE].faces)} faces a frame`));
      JE(`${Wm} frames: ${OE.join(", ")||"no draws"}; uploaded ${Math.round(uE.buffer/1024)} KiB to buffers, ${Math.round(uE.texture/1024)} KiB to data textures`), Wm = 0
    }
  },
  7617: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => AE,
      F: () => lE,
      J: () => ME,
      L: () => TE,
      P: () => yE,
      S: () => hE,
      U: () => oE,
      Y: () => pE,
      _: () => PE,
      ab: () => JE,
      b: () => DE,
      d: () => qE,
      g: () => CE,
      j: () => uE,
      n: () => eE,
      r: () => UE,
      t: () => IE,
      w: () => cE,
      y: () => OE,
      z: () => LE
    });
    const uE = {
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
      OE = "_vs2fs_location0";

    function pE(EE) {
      return EE.replace(`\nvec3 ${OE} = vec3(0);\n`, `\nout vec3 ${OE};\n`)
    }
    const lE = 0,
      UE = 4,
      DE = 6,
      qE = [0, 1, 2, 0, 2, 3],
      CE = 2048,
      IE = 4,
      cE = 256,
      LE = 64,
      ME = 268435456,
      eE = 65536,
      AE = /^#version [^\n]*\/\/ program (\S+)$/m;

    function PE(EE) {
      return null === EE.name ? `#${EE.id}` : `#${EE.id} ${EE.name}`
    }
    const oE = [],
      JE = new WeakMap,
      TE = new WeakMap,
      yE = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let bE = 1;
    const HE = new WeakMap;

    function hE(EE) {
      if (null === EE) return 0;
      let mE = HE.get(EE);
      return void 0 === mE && (mE = bE++, HE.set(EE, mE)), mE
    }
  },
  7623: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      g: () => pE,
      i: () => lE,
      k: () => UE
    });
    var uE = XE(7630);
    const OE = 20,
      pE = 24,
      lE = Reflect.apply;

    function UE(EE, mE, XE) {
      if (!EE) return;
      const OE = EE[mE];
      if ("function" === typeof OE) {
        const pE = XE(OE);
        EE[mE] = pE, (0, uE.j)(pE, OE)
      }
    }
  },
  7634: (EE, mE, XE) => {
    function uE(EE) {
      if (null === EE) return "backend: none picked (no renderer build)";
      const mE = EE.adapter ? `${EE.adapter.vendor}/${EE.adapter.architecture}` : "none";
      return `backend ${EE.backend}: reason ${EE.reason}, source ${EE.source}, adapter ${mE}`
    }
    XE.d(mE, {
      c: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);