export const id = 67;
export const ids = [67];
export const modules = {
  8264: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID
    });
    var cD = aD(25),
      mD = aD(28),
      kD = aD(1645),
      TD = aD(2381);
    const vD = 3e4,
      nD = 1e3;

    function sD() {
      return "visible" === document.visibilityState && "inGame" === cD.d.get("gameState") && (0, kD.y)()
    }

    function ID(DD, ED) {
      (0, TD.o)() || function(DD, ED, aD) {
        let cD = 0;
        const mD = setInterval((() => {
          ED() && (cD += nD, cD >= DD && (clearInterval(mD), aD()))
        }), nD)
      }(vD, sD, (() => {
        ED().then((() => {
          DD(`saved for the player after ${vD/1e3} s of play`), (0, TD.A)(), mD.l.Ou("chat", {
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
  8261: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      installRenderDebug: () => fE,
      renderDebugPlayable: () => hE,
      startRenderDebug: () => lE,
      waitForDraw: () => YE
    });
    var cD = aD(2438),
      mD = aD(8264),
      kD = aD(2381);
    const TD = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function vD(DD) {
      return 7 & DD
    }

    function nD(DD) {
      return DD >>> 11 & 1
    }

    function sD(DD) {
      return [1 + (DD >>> 18 & 63), 1 + (DD >>> 24 & 63)]
    }
    const ID = 9 / 16,
      uD = 7 / 16,
      yD = 9 / 16;

    function SD(DD, ED) {
      const [aD, , cD] = DD, mD = vD(cD), kD = function(DD, ED, aD) {
        return ED + (1 === (22 >>> DD & 1) ? 4 - aD : aD) & 3
      }(mD, nD(cD), ED), TD = mD >>> 1, [SD, CD] = sD(aD), FD = 1 === kD || 2 === kD ? SD : 0, jD = kD >= 2 ? CD : 0, VD = [63 & aD, aD >>> 6 & 63, aD >>> 12 & 63], eD = [...VD];
      return eD[2 === TD ? 0 : 2] += FD, eD[1 === TD ? 0 : 1] += jD, eD[1] += function(DD, ED, aD) {
          if (DD >>> 21 & 1) return 0;
          const cD = ED >>> 1 !== 1;
          return (cD ? aD >= 2 : 2 === ED) ? -(DD >>> 12 & 15) / 16 : cD ? (DD >>> 24 & 15) / 16 : 0
        }(cD, mD, kD),
        function(DD, ED, aD, cD) {
          if (0 === (DD >>> 21 & 1)) return;
          const mD = DD >>> 25 & 15;
          if (0 !== mD) {
            const kD = 3 === (DD >>> 22 & 3),
              TD = kD ? (3 + 2 * (3 & mD)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & mD],
              vD = kD ? (5 + 2 * (mD >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][mD >>> 2],
              nD = (DD >>> 22 & 1 ? ED >>> 1 === 2 : 1 === (DD >>> 24 & 1)) ? 0 : 2;
            cD[nD] = aD[nD] + (cD[nD] > aD[nD] ? vD : TD)
          }
          if (DD >>> 22 & 1) cD[ED >>> 1] += 0 === (1 & ED) ? ID : -ID;
          else if (DD >>> 23 & 1) {
            const ED = DD >>> 24 & 1 ? 2 : 0;
            cD[ED] = aD[ED] + (cD[ED] > aD[ED] ? yD : uD)
          }
        }(cD, mD, VD, eD), eD
    }

    function CD(DD) {
      const ED = Math.max(...sD(DD[0]));
      return 1 === ED ? "1" : ED <= 4 ? "2-4" : ED <= 16 ? "5-16" : "17-64"
    }
    const FD = 16;

    function jD(DD) {
      let ED = 2166136261;
      for (let aD = 0; aD < DD.length; aD++) ED = Math.imul(ED ^ DD[aD], 16777619);
      return ED >>> 0
    }

    function VD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const cD = Math.max(0, ED - aD),
        mD = Math.min(DD.length, ED + aD),
        kD = [];
      for (let TD = cD; TD < mD; TD++) {
        const aD = DD[TD].toString(16).padStart(2, "0");
        kD.push(TD === ED ? `[${aD}]` : aD)
      }
      return kD.join(" ")
    }
    var eD = aD(8272);
    class bD {
      constructor(DD, ED) {
        this.print = DD, this.now = ED, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Dy = [], this.dropped = 0
      }
      line(DD) {
        const ED = this.now();
        if (ED - this.second >= 1e3 && (this.second = ED, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(DD);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${DD} (the last line here: the rest go to bloxdDebug.save())` : DD)
      }
      keep(DD) {
        this.sections++, this.store(DD)
      }
      store(DD) {
        this.Dy.push(`${new Date(Date.now()).toISOString()} ${DD}`), this.Dy.length > 2e4 && (this.Dy.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Dy].join("\n")
      }
    }
    let WD = null;

    function wD() {
      if (null === WD) {
        const DD = new bD((DD => {
          (0, kD.k)("render", DD)
        }), (() => performance.now()));
        (0, kD.g)("render", (() => DD.dump())), WD = DD
      }
      return WD
    }

    function MD(DD) {
      wD().line(DD)
    }

    function AD(DD) {
      wD().keep(DD)
    }

    function PD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return DD.length <= ED ? DD : `${DD.slice(0,ED)}... (${DD.length-ED} more characters)`
    }

    function ND(DD, ED, aD, cD, mD, kD) {
      const TD = eD.D.pendingCheck;
      if (null === TD) return;
      const vD = "undefined" !== typeof WebGL2RenderingContext && DD instanceof WebGL2RenderingContext,
        nD = {
          gl: DD,
          program: aD,
          call: cD,
          zy: mD,
          instances: kD,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (TD.draws.push(nD), vD) try {
        const cD = function(DD) {
          const ED = [],
            aD = new Map,
            cD = Math.min(16, DD.getParameter(eD.g.MAX_VERTEX_ATTRIBS));
          for (let mD = 0; mD < cD; mD++) {
            if (!DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const cD = DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              kD = DD.getVertexAttribOffset(mD, eD.g.VERTEX_ATTRIB_ARRAY_POINTER),
              TD = DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_STRIDE),
              vD = DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_SIZE),
              nD = DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_TYPE),
              sD = "VERTEX_ATTRIB_ARRAY_INTEGER" in DD && DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_INTEGER),
              ID = "VERTEX_ATTRIB_ARRAY_DIVISOR" in DD ? DD.getVertexAttrib(mD, eD.g.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            aD.set(mD, {
              buffer: cD,
              offset: kD,
              stride: TD
            }), ED.push(`@${mD} buf#${(0,eD.E)(cD)} +${kD} stride ${TD} ${vD}x0x${nD.toString(16)}${sD?" int":""} div ${ID}`)
          }
          return {
            lines: ED,
            byLocation: aD
          }
        }(DD);
        if (nD.attributes = cD.lines, "inst" === aD.terrain) {
          const {
            group: mD,
            chunk: vD
          } = function(DD, ED, aD) {
            const cD = ED.get(eD.b),
              mD = DD.getVertexAttrib(eD.b, eD.g.CURRENT_VERTEX_ATTRIB),
              kD = cD ? `+${cD.offset}` : mD ? Array.from(mD).slice(0, 3).join(",") : "?";
            let TD = aD.groups.get(kD);
            return void 0 === TD && (TD = aD.groups.size, aD.groups.set(kD, TD)), {
              group: TD,
              chunk: kD
            }
          }(DD, cD.byLocation, TD);
          nD.group = mD, nD.chunk = vD;
          for (const DD of [eD.v, eD.i]) {
            var sD;
            const ED = null === (sD = cD.byLocation.get(DD)) || void 0 === sD ? void 0 : sD.buffer;
            ED && nD.pages.push({
              kind: "buf",
              buffer: ED
            })
          }! function(DD, ED, aD, cD, mD, kD, TD) {
            const vD = cD.get(eD.v),
              nD = TD.parts.get(kD);
            if (void 0 === nD && TD.parts.size >= eD.l) return;
            const sD = Math.min(mD, eD.p, eD.n - (null !== nD && void 0 !== nD ? nD : 0));
            if (null === vD || void 0 === vD || !vD.buffer || sD <= 0) return;
            const ID = GD(DD, ED, aD);
            if (!ID) return;
            const uD = vD.stride || 12,
              yD = rD(DD, vD.buffer, vD.offset, (sD - 1) * uD + 12),
              SD = new DataView(yD.buffer),
              CD = function(DD, ED) {
                const aD = function(DD) {
                    const ED = JD.get(DD);
                    if (void 0 !== ED && (null === ED || DD.isProgram(ED))) return ED;
                    eD.D.inProbe = !0;
                    let aD = null;
                    try {
                      aD = tD(DD, qD, BD, "fed", "the record feed")
                    } finally {
                      eD.D.inProbe = !1
                    }
                    return JD.set(DD, aD), aD
                  }(DD),
                  cD = aD ? QD(DD, aD, ED, (() => {
                    DD.drawArraysInstanced(eD.g.POINTS, 0, 1, ED)
                  }), "decode probe input (the record feed)") : null;
                return cD ? new Uint32Array(cD.buffer) : null
              }(DD, sD);
            CD || TD.fed.failed++;
            const FD = QD(DD, ID, 4 * sD, (() => {
              DD.drawArraysInstanced(eD.g.POINTS, 0, 4, sD)
            }));
            if (!FD) return;
            TD.parts.set(kD, (null !== nD && void 0 !== nD ? nD : 0) + sD);
            for (let jD = 0; jD < sD; jD++) {
              const DD = jD * uD,
                ED = [SD.getUint32(DD, !0), SD.getUint32(DD + 4, !0), SD.getUint32(DD + 8, !0)],
                aD = CD ? [CD[3 * jD], CD[3 * jD + 1], CD[3 * jD + 2]] : ED;
              CD && (TD.fed.records++, aD.some(((DD, aD) => DD !== ED[aD])) && (TD.fed.differing++, TD.fed.first.length < 8 && TD.fed.first.push(`part ${kD} instance ${jD}: fed ${aD.map(xD).join(" ")} buffer ${ED.map(xD).join(" ")}`)));
              for (let cD = 0; cD < 4; cD++) {
                const DD = 3 * (4 * jD + cD);
                TD.vertices.push({
                  record: aD,
                  slot: cD,
                  group: kD,
                  gpu: [FD[DD], FD[DD + 1], FD[DD + 2]]
                })
              }
            }
          }(DD, ED, aD, cD.byLocation, kD, mD, TD)
        } else {
          const cD = RD(DD, ED, 16),
            kD = RD(DD, ED, 8);
          for (const DD of [cD, kD]) DD && nD.pages.push({
            kind: "tex",
            texture: DD
          });
          cD && function(DD, ED, aD, cD, mD, kD) {
            if (kD.parts.size >= eD.l) return;
            const TD = GD(DD, ED, aD);
            if (!TD) return;
            let vD = 6 * eD.n;
            const nD = [];
            for (const [SD, CD] of mD) {
              const DD = Math.min(CD, vD, Math.max(6, 6 * Math.floor(eD.n / mD.length)));
              DD > 0 && (nD.push([SD, DD]), vD -= DD)
            }
            const sD = nD.reduce(((DD, ED) => {
                let [, aD] = ED;
                return DD + aD
              }), 0),
              ID = QD(DD, TD, sD, (() => {
                for (const [ED, aD] of nD) DD.drawArrays(eD.g.POINTS, ED, aD)
              }));
            if (!ID) return;
            let uD = 0;
            for (const [SD, CD] of nD) {
              const ED = Math.floor(SD / 6),
                aD = Math.floor((SD + CD - 1) / 6) - ED + 1,
                mD = XD(DD, cD, eD.d, ED, aD);
              for (let DD = SD; DD < SD + CD; DD++, uD++) {
                var yD;
                const aD = 4 * (Math.floor(DD / 6) - ED),
                  cD = [mD[aD], mD[aD + 1], mD[aD + 2]];
                kD.parts.set(mD[aD + 3], (null !== (yD = kD.parts.get(mD[aD + 3])) && void 0 !== yD ? yD : 0) + (DD % 6 === 0 ? 1 : 0)), kD.vertices.push({
                  record: cD,
                  slot: eD.c[DD % 6],
                  group: mD[aD + 3],
                  gpu: [ID[3 * uD], ID[3 * uD + 1], ID[3 * uD + 2]]
                })
              }
            }
          }(DD, ED, aD, cD, mD, TD)
        }
      } catch (ID) {
        MD(`decode probe failed on program ${(0,eD.M)(aD)}: ${String(ID)}`)
      }
    }

    function GD(DD, ED, aD) {
      if (void 0 !== aD.probe) return aD.probe && KD(DD, ED, aD.probe), aD.probe;
      aD.probe = null, eD.D.inProbe = !0;
      try {
        aD.probe = function(DD, ED) {
          return tD(DD, (0, eD.L)(ED.vertex), ED.fragment, eD.o, `program ${(0,eD.M)(ED)}'s twin`)
        }(DD, aD)
      } finally {
        eD.D.inProbe = !1
      }
      return aD.probe && KD(DD, ED, aD.probe), aD.probe
    }

    function tD(DD, ED, aD, cD, mD) {
      const kD = [DD.createShader(eD.g.VERTEX_SHADER), DD.createShader(eD.g.FRAGMENT_SHADER)],
        TD = DD.createProgram();
      if (!TD || !kD[0] || !kD[1]) return null;
      DD.shaderSource(kD[0], ED), DD.shaderSource(kD[1], aD);
      for (const nD of kD) DD.compileShader(nD), DD.attachShader(TD, nD);
      DD.transformFeedbackVaryings(TD, [cD], eD.g.INTERLEAVED_ATTRIBS), DD.linkProgram(TD);
      for (const nD of kD) DD.deleteShader(nD);
      var vD;
      return DD.getProgramParameter(TD, eD.g.LINK_STATUS) ? TD : (MD(`decode probe: ${mD} failed to link: ${PD(null!==(vD=DD.getProgramInfoLog(TD))&&void 0!==vD?vD:"",300)}`), DD.deleteProgram(TD), null)
    }

    function KD(DD, ED, aD) {
      const cD = DD.getProgramParameter(ED, eD.g.ACTIVE_UNIFORM_BLOCKS);
      for (let vD = 0; vD < cD; vD++) {
        const cD = DD.getActiveUniformBlockName(ED, vD),
          mD = null === cD ? eD.g.INVALID_INDEX : DD.getUniformBlockIndex(aD, cD);
        mD !== eD.g.INVALID_INDEX && DD.uniformBlockBinding(aD, mD, DD.getActiveUniformBlockParameter(ED, vD, eD.g.UNIFORM_BLOCK_BINDING))
      }
      const mD = DD.getParameter(eD.g.CURRENT_PROGRAM);
      DD.useProgram(aD);
      const kD = DD.getProgramParameter(ED, eD.g.ACTIVE_UNIFORMS),
        TD = DD.getActiveUniforms(ED, [...Array(kD).keys()], eD.g.UNIFORM_BLOCK_INDEX);
      for (let vD = 0; vD < kD; vD++) {
        const cD = DD.getActiveUniform(ED, vD);
        if (!cD || -1 !== TD[vD]) continue;
        const mD = cD.name.replace(/\[0\]$/, "");
        for (let kD = 0; kD < cD.size; kD++) {
          const TD = cD.size > 1 ? `${mD}[${kD}]` : cD.name,
            vD = DD.getUniformLocation(ED, TD),
            nD = DD.getUniformLocation(aD, TD);
          vD && nD && HD(DD, nD, cD.type, DD.getUniform(ED, vD))
        }
      }
      DD.useProgram(mD)
    }

    function HD(DD, ED, aD, cD) {
      const mD = ArrayBuffer.isView(cD) ? Array.from(cD) : [Number(cD)];
      switch (aD) {
        case eD.g.FLOAT:
          return void DD.uniform1f(ED, mD[0]);
        case eD.g.FLOAT_VEC2:
          return void DD.uniform2fv(ED, mD);
        case eD.g.FLOAT_VEC3:
          return void DD.uniform3fv(ED, mD);
        case eD.g.FLOAT_VEC4:
          return void DD.uniform4fv(ED, mD);
        case eD.g.FLOAT_MAT3:
          return void DD.uniformMatrix3fv(ED, !1, mD);
        case eD.g.FLOAT_MAT4:
          return void DD.uniformMatrix4fv(ED, !1, mD);
        case eD.g.UNSIGNED_INT:
          return void DD.uniform1ui(ED, mD[0]);
        case eD.g.UNSIGNED_INT_VEC2:
          return void DD.uniform2uiv(ED, mD);
        case eD.g.UNSIGNED_INT_VEC3:
          return void DD.uniform3uiv(ED, mD);
        case eD.g.UNSIGNED_INT_VEC4:
          return void DD.uniform4uiv(ED, mD);
        case eD.g.INT_VEC2:
          return void DD.uniform2iv(ED, mD);
        case eD.g.INT_VEC3:
          return void DD.uniform3iv(ED, mD);
        case eD.g.INT_VEC4:
          return void DD.uniform4iv(ED, mD);
        default:
          DD.uniform1i(ED, mD[0])
      }
    }

    function QD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const kD = DD.getParameter(eD.g.CURRENT_PROGRAM),
        TD = DD.getParameter(eD.g.TRANSFORM_FEEDBACK_BINDING),
        vD = DD.getParameter(eD.g.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        nD = DD.getParameter(eD.g.COPY_READ_BUFFER_BINDING),
        sD = DD.isEnabled(eD.g.RASTERIZER_DISCARD),
        ID = DD.createTransformFeedback(),
        uD = DD.createBuffer();
      eD.D.inProbe = !0;
      try {
        const kD = DD.getError();
        kD !== eD.g.NO_ERROR && MD(`GL error 0x${kD.toString(16)} pending before the decode probe (the renderer's)`), DD.useProgram(ED), DD.bindTransformFeedback(eD.g.TRANSFORM_FEEDBACK, ID), DD.bindBuffer(eD.g.TRANSFORM_FEEDBACK_BUFFER, uD), DD.bufferData(eD.g.TRANSFORM_FEEDBACK_BUFFER, 12 * aD, eD.g.STREAM_READ), DD.bindBufferBase(eD.g.TRANSFORM_FEEDBACK_BUFFER, 0, uD), DD.enable(eD.g.RASTERIZER_DISCARD), DD.beginTransformFeedback(eD.g.POINTS), cD(), DD.endTransformFeedback(), DD.bindBufferBase(eD.g.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const TD = DD.getError();
        if (TD !== eD.g.NO_ERROR) return MD(`${mD}: GL error 0x${TD.toString(16)} on the feedback draw`), null;
        const vD = new Float32Array(3 * aD);
        return DD.bindBuffer(eD.g.COPY_READ_BUFFER, uD), DD.getBufferSubData(eD.g.COPY_READ_BUFFER, 0, vD), vD
      } finally {
        sD || DD.disable(eD.g.RASTERIZER_DISCARD), DD.bindTransformFeedback(eD.g.TRANSFORM_FEEDBACK, TD), DD.bindBuffer(eD.g.TRANSFORM_FEEDBACK_BUFFER, vD), DD.bindBuffer(eD.g.COPY_READ_BUFFER, nD), DD.deleteTransformFeedback(ID), DD.deleteBuffer(uD), DD.useProgram(kD), eD.D.inProbe = !1
      }
    }

    function rD(DD, ED, aD, cD) {
      const mD = DD.getParameter(eD.g.COPY_READ_BUFFER_BINDING),
        kD = new Uint8Array(cD);
      return DD.bindBuffer(eD.g.COPY_READ_BUFFER, ED), DD.getBufferSubData(eD.g.COPY_READ_BUFFER, aD, kD), DD.bindBuffer(eD.g.COPY_READ_BUFFER, mD), kD
    }
    const qD = `#version 300 es\nlayout(location = ${eD.v}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      BD = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      JD = new WeakMap;

    function RD(DD, ED, aD) {
      const cD = DD.getProgramParameter(ED, eD.g.ACTIVE_UNIFORMS),
        mD = DD.getParameter(eD.g.ACTIVE_TEXTURE);
      try {
        for (let mD = 0; mD < cD; mD++) {
          const cD = DD.getActiveUniform(ED, mD);
          if ((null === cD || void 0 === cD ? void 0 : cD.type) !== eD.g.UNSIGNED_INT_SAMPLER_2D) continue;
          const kD = DD.getUniformLocation(ED, cD.name),
            TD = kD ? DD.getUniform(ED, kD) : -1;
          if (TD < 0) continue;
          DD.activeTexture(eD.g.TEXTURE0 + TD);
          const vD = DD.getParameter(eD.g.TEXTURE_BINDING_2D);
          if (vD && eD.C.get(vD) === aD) return vD
        }
        return null
      } finally {
        DD.activeTexture(mD)
      }
    }

    function XD(DD, ED, aD, cD, mD) {
      const kD = new Uint32Array(4 * mD),
        TD = DD.getParameter(eD.g.READ_FRAMEBUFFER_BINDING),
        vD = DD.createFramebuffer();
      DD.bindFramebuffer(eD.g.READ_FRAMEBUFFER, vD), DD.framebufferTexture2D(eD.g.READ_FRAMEBUFFER, eD.g.COLOR_ATTACHMENT0, eD.g.TEXTURE_2D, ED, 0);
      try {
        let ED = 0;
        for (; ED < mD;) {
          const TD = cD + ED,
            vD = TD % aD,
            nD = Math.min(mD - ED, aD - vD);
          DD.readPixels(vD, Math.floor(TD / aD), nD, 1, eD.g.RGBA_INTEGER, eD.g.UNSIGNED_INT, kD.subarray(4 * ED, 4 * (ED + nD))), ED += nD
        }
      } finally {
        DD.bindFramebuffer(eD.g.READ_FRAMEBUFFER, TD), DD.deleteFramebuffer(vD)
      }
      return kD
    }

    function oD(DD, ED, aD) {
      let cD = 0,
        mD = 0;
      for (let nD = 0; nD < ED.bytes.length; nD += eD.h) {
        cD++;
        const DD = Math.min(nD + eD.h, ED.bytes.length);
        jD(ED.bytes.subarray(nD, DD)) !== jD(aD.subarray(nD, DD)) && mD++
      }
      const kD = `${DD} ${ED.bytes.length} B cpu ${jD(ED.bytes).toString(16)} gpu ${jD(aD).toString(16)}, ${mD}/${cD} blocks differ${ED.missed?`, ${ED.missed} GPU-side writes uncopied`:""}`;
      if (0 === mD) return kD;
      const {
        count: TD,
        offsets: vD
      } = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const cD = Math.min(DD.length, ED.length);
        let mD = Math.abs(DD.length - ED.length);
        const kD = [];
        for (let TD = 0; TD < cD; TD++) DD[TD] !== ED[TD] && (mD++, kD.length < aD && kD.push(TD));
        return {
          count: mD,
          offsets: kD
        }
      }(ED.bytes, aD);
      return AD([`${kD}: ${TD} bytes differ`, ...vD.map((DD => `  +${DD}: cpu ${VD(ED.bytes,DD)} | gpu ${VD(aD,DD)}`))].join("\n")), `${kD}: ${TD} bytes differ, first at ${vD.join(", ")} (context in the saved file)`
    }

    function LD(DD) {
      if (0 === DD.vertices.length) return void MD(`decode probe (${DD.reason}): no terrain draw probed (${DD.draws.length} seen)`);
      const ED = function(DD) {
          const ED = new Map;
          for (const cD of DD) {
            const DD = ED.get(cD.group);
            DD ? DD.push(cD) : ED.set(cD.group, [cD])
          }
          const aD = {
            vertices: DD.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [cD, mD] of ED) {
            const DD = new Map,
              ED = mD.map((ED => {
                const aD = SD(ED.record, ED.slot),
                  cD = [ED.gpu[0] - aD[0], ED.gpu[1] - aD[1], ED.gpu[2] - aD[2]],
                  mD = cD.map((DD => Math.round(64 * DD))).join(","),
                  kD = DD.get(mD);
                return kD ? kD.count++ : DD.set(mD, {
                  count: 1,
                  offset: cD
                }), aD
              }));
            let kD = [0, 0, 0],
              TD = 0;
            for (const aD of DD.values()) aD.count > TD && (TD = aD.count, kD = aD.offset);
            aD.translations.set(cD, kD), mD.forEach(((DD, cD) => {
              var mD;
              const TD = [ED[cD][0] + kD[0], ED[cD][1] + kD[1], ED[cD][2] + kD[2]];
              if (TD.every(((ED, aD) => {
                  return cD = DD.gpu[aD], mD = ED, Math.abs(cD - mD) <= Math.max(.001, 1e-6 * Math.abs(mD));
                  var cD, mD
                }))) return;
              aD.mismatches++, aD.byDirection[vD(DD.record[2])]++, aD.byDiagonal[nD(DD.record[2])]++;
              const sD = CD(DD.record);
              aD.byBand[sD] = (null !== (mD = aD.byBand[sD]) && void 0 !== mD ? mD : 0) + 1, aD.first.length < FD && aD.first.push({
                ...DD,
                expected: TD
              })
            }))
          }
          return aD
        }(DD.vertices),
        aD = ED.byDirection.map(((DD, ED) => DD ? `${TD[ED]} ${DD}` : "")).filter(Boolean).join(" "),
        cD = Object.entries(ED.byBand).map((DD => {
          let [ED, aD] = DD;
          return `${ED}: ${aD}`
        })).join(" ");
      if (MD(`decode probe (${DD.reason}): ${ED.mismatches}/${ED.vertices} vertices differ from the CPU decode over ${DD.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ED.mismatches ? ` by direction [${aD}] diagonal [0: ${ED.byDiagonal[0]} 1: ${ED.byDiagonal[1]}] extent [${cD}]` : "")), DD.fed.records > 0 || DD.fed.failed > 0) {
        MD(`decode probe input: ${DD.fed.differing}/${DD.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (DD.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (DD.fed.failed ? `; the feed failed on ${DD.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ED of DD.fed.first) MD(`  ${ED}`)
      }
      for (const mD of ED.first) {
        const [DD, ED, aD] = mD.record;
        MD(`  mismatch part ${mD.group} r0 ${DD.toString(16)} r1 ${ED.toString(16)} r2 ${aD.toString(16)} slot ${mD.slot} (${TD[vD(aD)]}): expected ${mD.expected.map(iD).join(",")} gpu ${mD.gpu.map(iD).join(",")}`)
      }
      AD(`decode probe translations: ${[...ED.translations].map((DD=>{let[ED,aD]=DD;return`${ED}: ${aD.map(iD).join(",")}`})).join("; ")}`)
    }

    function xD(DD) {
      return DD.toString(16)
    }

    function iD(DD) {
      return Number.isInteger(DD) ? String(DD) : DD.toFixed(3)
    }

    function zD(DD) {
      return null !== eD.D.pendingCheck ? Promise.resolve() : new Promise((ED => {
        let aD = !1;
        const cD = {
          reason: DD,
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
        eD.D.pendingCheck = cD;
        const mD = () => {
            eD.D.pendingCheck = null;
            try {
              ! function(DD) {
                MD(`draw ranges (${DD.reason}): ${DD.terrainDraws} terrain draws in the frame, the first ${DD.draws.length} here`);
                for (const ED of DD.draws) {
                  const DD = ED.zy.slice(0, 8).map((DD => {
                      let [ED, aD] = DD;
                      return `${ED}+${aD}`
                    })).join(" "),
                    aD = ED.zy.length > 8 ? ` (+${ED.zy.length-8} ranges)` : "";
                  MD(`  ${(0,eD.M)(ED.program)} ${ED.program.terrain} ${ED.call} ${DD}${aD} x${ED.instances}${ED.group>=0?` part ${ED.group} chunk ${ED.chunk}`:""} | ${ED.attributes.join(" | ")}`)
                }
              }(cD), LD(cD);
              cD.draws.some((DD => "undefined" !== typeof WebGL2RenderingContext && DD.gl instanceof WebGL2RenderingContext)) || 0 === cD.draws.length ? function(DD) {
                const ED = [],
                  aD = new Map;
                for (const cD of DD)
                  if ("undefined" !== typeof WebGL2RenderingContext && cD.gl instanceof WebGL2RenderingContext)
                    for (const DD of cD.pages) aD.set("buf" === DD.kind ? DD.buffer : DD.texture, {
                      page: DD,
                      gl: cD.gl
                    });
                for (const [cD, {
                    page: mD,
                    gl: kD
                  }] of aD) {
                  const DD = eD.P.get(cD);
                  if (!DD) {
                    ED.push(`${mD.kind}#${(0,eD.E)(cD)}: no CPU copy (${eD.D.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === mD.kind) {
                    ED.push(oD(`buf#${DD.id}`, DD, rD(kD, mD.buffer, 0, DD.bytes.length)));
                    continue
                  }
                  const aD = XD(kD, mD.texture, DD.width, 0, DD.width * DD.height),
                    TD = 16 === DD.texelBytes ? new Uint8Array(aD.buffer) : new Uint8Array(new Uint16Array(aD).buffer);
                  ED.push(oD(`tex#${DD.id} (${16===DD.texelBytes?"records":"light"})`, DD, TD))
                }
                for (const cD of ED) MD(`page readback ${cD}`)
              }(cD.draws) : MD("page readback: none on WebGL1 (no buffer readback)")
            } catch (DD) {
              MD(`check failed: ${String(DD)}`)
            }
            ED()
          },
          kD = () => {
            if (cD.draws.length > 0 && !aD) return aD = !0, void setTimeout(mD, 0);
            aD || requestAnimationFrame(kD)
          };
        requestAnimationFrame(kD), setTimeout((() => {
          aD || (aD = !0, mD())
        }), 5e3)
      }))
    }
    var fD = aD(8277);
    let lD = !1;
    const hD = new WeakMap,
      YD = new WeakMap,
      UD = new WeakMap,
      pD = {
        gl: 0,
        lost: 0
      };
    let gD = {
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
      ZD = {
        buffer: 0,
        texture: 0
      },
      OD = 0;

    function dD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (DD instanceof ArrayBuffer) return new Uint8Array(DD, ED, aD || void 0);
      if (!ArrayBuffer.isView(DD)) return null;
      const cD = "BYTES_PER_ELEMENT" in DD ? DD.BYTES_PER_ELEMENT : 1,
        mD = DD.byteOffset + ED * cD,
        kD = aD ? aD * cD : DD.byteLength - ED * cD;
      return new Uint8Array(DD.buffer, mD, Math.max(0, kD))
    }

    function DE(DD, ED) {
      const aD = function(DD) {
        switch (DD) {
          case eD.g.ARRAY_BUFFER:
            return eD.g.ARRAY_BUFFER_BINDING;
          case eD.g.ELEMENT_ARRAY_BUFFER:
            return eD.g.ELEMENT_ARRAY_BUFFER_BINDING;
          case eD.g.COPY_READ_BUFFER:
            return eD.g.COPY_READ_BUFFER_BINDING;
          case eD.g.COPY_WRITE_BUFFER:
            return eD.g.COPY_WRITE_BUFFER_BINDING;
          case eD.g.UNIFORM_BUFFER:
            return eD.g.UNIFORM_BUFFER_BINDING;
          case eD.g.PIXEL_UNPACK_BUFFER:
            return eD.g.PIXEL_UNPACK_BUFFER_BINDING;
          case eD.g.TRANSFORM_FEEDBACK_BUFFER:
            return eD.g.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ED);
      return aD ? DD.getParameter(aD) : null
    }

    function EE(DD) {
      const ED = eD.P.get(DD);
      ED && (eD.D.shadowBytes -= ED.bytes.length, eD.P.delete(DD))
    }

    function aE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      EE(DD), eD.D.shadowBytes + ED > eD.z ? eD.D.uncopied++ : (eD.D.shadowBytes += ED, eD.P.set(DD, {
        id: (0, eD.E)(DD),
        bytes: new Uint8Array(ED),
        width: aD,
        height: cD,
        texelBytes: mD,
        missed: 0
      }))
    }

    function cE(DD, ED) {
      for (const aD of ["deleteBuffer", "deleteTexture"])(0, fD.j)(DD, aD, (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return aD[0] && EE(aD[0]), (0, fD.g)(DD, this, aD)
      }));
      (0, fD.j)(DD, "shaderSource", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return aD[0] && "string" === typeof aD[1] && hD.set(aD[0], aD[1]), (0, fD.g)(DD, this, aD)
      })), (0, fD.j)(DD, "attachShader", (DD => function() {
        for (var ED, aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        const kD = cD[0],
          TD = null !== (ED = YD.get(kD)) && void 0 !== ED ? ED : [];
        return TD.push(cD[1]), YD.set(kD, TD), (0, fD.g)(DD, this, cD)
      })), (0, fD.j)(DD, "linkProgram", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        return eD.D.inProbe || function(DD, ED) {
          var aD, cD, mD;
          "undefined" !== typeof HTMLCanvasElement && DD.canvas instanceof HTMLCanvasElement && function(DD) {
            if (sE.has(DD)) return;
            sE.add(DD);
            for (const ED of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) DD.addEventListener(ED, (DD => {
              pD.lost < fD.b && (pD.lost++, MD(`${ED}${"statusMessage"in DD?`: ${String(DD.statusMessage)}`:""}`))
            }))
          }(DD.canvas);
          eD.D.context ??= DD;
          const kD = null !== (aD = YD.get(ED)) && void 0 !== aD ? aD : [];
          let TD = "",
            vD = "";
          for (const ID of kD) {
            var nD;
            const DD = null !== (nD = hD.get(ID)) && void 0 !== nD ? nD : "";
            /\bgl_Position\b/.test(DD) ? TD = DD : vD = DD
          }
          const sD = {
            id: (0, eD.E)(ED),
            name: null !== (cD = null === (mD = eD.s.exec(TD)) || void 0 === mD ? void 0 : mD[1]) && void 0 !== cD ? cD : null,
            gl: DD,
            vertex: TD,
            fragment: vD,
            terrain: kE(TD),
            checked: !1,
            firstDraw: !1
          };
          if (UD.set(ED, sD), eD.H.push([ED, sD]), null !== sD.terrain) {
            const ED = kD.map((ED => {
              var aD;
              return null !== (aD = DD.getShaderInfoLog(ED)) && void 0 !== aD ? aD : ""
            })).filter((DD => "" !== DD.trim()));
            ED.length > 0 && AD(`program ${(0,eD.M)(sD)} (${sD.terrain}) shader logs:\n${PD(ED.join("\n"))}`)
          }
        }(this, aD[0]), mD
      })), (0, fD.j)(DD, "bufferData", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        if (!eD.D.inProbe) {
          const DD = DE(this, aD[0]);
          if (DD) {
            var kD, TD, vD;
            const ED = "number" === typeof aD[1] ? null : dD(aD[1], null !== (kD = aD[3]) && void 0 !== kD ? kD : 0, null !== (TD = aD[4]) && void 0 !== TD ? TD : 0);
            var nD;
            if (aE(DD, "number" === typeof aD[1] ? aD[1] : null !== (vD = null === ED || void 0 === ED ? void 0 : ED.length) && void 0 !== vD ? vD : 0), ED) null === (nD = eD.P.get(DD)) || void 0 === nD || nD.bytes.set(ED)
          }
        }
        return mD
      })), (0, fD.j)(DD, "bufferSubData", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        if (!eD.D.inProbe) {
          var kD, TD;
          const DD = DE(this, aD[0]),
            ED = DD ? eD.P.get(DD) : void 0,
            cD = dD(aD[2], null !== (kD = aD[3]) && void 0 !== kD ? kD : 0, null !== (TD = aD[4]) && void 0 !== TD ? TD : 0);
          if (ED && cD) {
            const DD = aD[1];
            ED.bytes.set(cD.subarray(0, Math.max(0, ED.bytes.length - DD)), DD), mE("buffer", ED, DD, cD.length)
          }
        }
        return mD
      })), ED && ((0, fD.j)(DD, "copyBufferSubData", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        if (!eD.D.inProbe) {
          const [DD, ED, cD, mD, kD] = aD, TD = DE(this, DD), vD = DE(this, ED), nD = TD ? eD.P.get(TD) : void 0, sD = vD ? eD.P.get(vD) : void 0;
          sD && (nD ? sD.bytes.set(nD.bytes.slice(cD, cD + kD), mD) : sD.missed++)
        }
        return mD
      })), (0, fD.j)(DD, "texStorage2D", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD),
          [, , kD, TD, vD] = aD;
        if (!eD.D.inProbe && (kD === eD.g.RGBA32UI || kD === eD.g.RGBA16UI)) {
          const DD = this.getParameter(eD.g.TEXTURE_BINDING_2D),
            ED = kD === eD.g.RGBA32UI ? 16 : 8;
          DD && (eD.C.set(DD, ED), aE(DD, TD * vD * ED, TD, vD, ED))
        }
        return mD
      })), (0, fD.j)(DD, "texSubImage2D", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        return !eD.D.inProbe && aD.length >= 9 && aD[0] === eD.g.TEXTURE_2D && 0 === aD[1] && function(DD, ED) {
          var aD;
          const cD = DD.getParameter(eD.g.TEXTURE_BINDING_2D),
            mD = cD ? eD.P.get(cD) : void 0;
          if (!mD) return;
          const [, , kD, TD, vD, nD] = ED;
          let sD = dD(ED[8], null !== (aD = ED[9]) && void 0 !== aD ? aD : 0);
          if (null === sD && "number" === typeof ED[8]) {
            const aD = DE(DD, eD.g.PIXEL_UNPACK_BUFFER),
              cD = aD ? eD.P.get(aD) : void 0;
            sD = cD ? cD.bytes.subarray(ED[8]) : null
          }
          if (null === sD) return void mD.missed++;
          const ID = DD.getParameter(eD.g.UNPACK_ROW_LENGTH) || vD,
            uD = DD.getParameter(eD.g.UNPACK_SKIP_ROWS),
            yD = DD.getParameter(eD.g.UNPACK_SKIP_PIXELS),
            SD = mD.texelBytes;
          for (let CD = 0; CD < nD; CD++) {
            const DD = ((uD + CD) * ID + yD) * SD,
              ED = ((TD + CD) * mD.width + kD) * SD;
            mD.bytes.set(sD.subarray(DD, DD + vD * SD), ED)
          }
          mE("texture", mD, (TD * mD.width + kD) * SD, vD * nD * SD)
        }(this, aD), mD
      })), (0, fD.j)(DD, "copyTexSubImage2D", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = aD[0] === eD.g.TEXTURE_2D ? this.getParameter(eD.g.TEXTURE_BINDING_2D) : null,
          kD = mD ? eD.P.get(mD) : void 0;
        return kD && kD.missed++, (0, fD.g)(DD, this, aD)
      })));
      for (const aD of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, fD.j)(DD, aD, (DD => function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        const kD = (0, fD.g)(DD, this, cD);
        return eD.D.inProbe || vE(this, aD, cD), kD
      }));
      (0, fD.j)(DD, "getExtension", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        const mD = (0, fD.g)(DD, this, aD);
        return mD && "object" === typeof mD && function(DD, ED, aD) {
          const cD = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ED in cD) || aD.bloxdRenderDebug) return;
          aD.bloxdRenderDebug = !0;
          for (const mD of cD[ED]) {
            const ED = aD[mD];
            "function" === typeof ED && (aD[mD] = function() {
              for (var cD = arguments.length, kD = new Array(cD), TD = 0; TD < cD; TD++) kD[TD] = arguments[TD];
              const vD = (0, fD.g)(ED, aD, kD);
              return eD.D.inProbe || vE(DD, mD, kD), vD
            })
          }
        }(this, aD[0], mD), mD
      }))
    }

    function mE(DD, ED, aD, cD) {
      ZD[DD] += cD, OD < 32 && ED.bytes.length >= 1 << 20 && (OD++, AD(`upload ${DD} #${ED.id} +${aD} ${cD} B`))
    }

    function kE(DD) {
      if (!DD.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(DD) || /in uvec3 _p2vs_location0\b/.test(DD) ? "inst" : "tex"
    }

    function TE(DD, ED, aD) {
      var cD;
      if (aD.checked) return;
      aD.checked = !0;
      const mD = DD.getProgramParameter(ED, eD.g.LINK_STATUS),
        kD = (null !== (cD = DD.getProgramInfoLog(ED)) && void 0 !== cD ? cD : "").trim();
      var TD;
      null === aD.terrain && mD || (MD(`program ${(0,eD.M)(aD)} ${null!==(TD=aD.terrain)&&void 0!==TD?TD:"other"} link ${mD?"ok":"FAILED"}${kD?`: ${PD(kD,300)}`:""}`), kD && AD(`program ${(0,eD.M)(aD)} link log:\n${PD(kD)}`))
    }

    function vE(DD, ED, aD) {
      var cD;
      const mD = DD.getParameter(eD.g.CURRENT_PROGRAM),
        kD = mD ? UD.get(mD) : void 0;
      if (!mD || !kD) return;
      const TD = null !== (cD = kD.terrain) && void 0 !== cD ? cD : "other",
        {
          zy: vD,
          instances: nD
        } = function(DD, ED) {
          switch (DD) {
            case "drawArrays":
              return {
                zy: [
                  [ED[1], ED[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                zy: [
                  [ED[1], ED[2]]
                ], instances: ED[3]
              };
            case "drawElements":
              return {
                zy: [
                  [0, ED[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                zy: [
                  [0, ED[1]]
                ], instances: ED[4]
              };
            case "multiDrawArraysWEBGL": {
              const DD = ED[1],
                aD = ED[3],
                cD = ED[2],
                mD = ED[4],
                kD = [];
              for (let TD = 0; TD < ED[5]; TD++) kD.push([DD[cD + TD], aD[mD + TD]]);
              return {
                zy: kD,
                instances: 1
              }
            }
            default:
              return {
                zy: [], instances: 0
              }
          }
        }(ED, aD),
        sD = "inst" === kD.terrain ? nD : vD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return DD + aD
        }), 0) / 6;
      if (gD[TD].draws++, gD[TD].faces += sD, null === kD.terrain) return;
      if (eD.D.context = DD, !kD.firstDraw) {
        kD.firstDraw = !0, TE(DD, mD, kD), nE || (nE = !0, MD(function(DD) {
          var ED;
          const aD = DD.getParameter(eD.g.DEPTH_FUNC),
            cD = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let mD = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in DD && DD.getParameter(eD.g.DRAW_FRAMEBUFFER_BINDING)) {
            const ED = DD;
            mD = ED.getFramebufferAttachmentParameter(eD.g.DRAW_FRAMEBUFFER, eD.g.DEPTH_ATTACHMENT, eD.g.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ED.getFramebufferAttachmentParameter(eD.g.DRAW_FRAMEBUFFER,eD.g.DEPTH_ATTACHMENT,eD.g.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ED.getFramebufferAttachmentParameter(eD.g.DRAW_FRAMEBUFFER,eD.g.DEPTH_ATTACHMENT,eD.g.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const kD = DD.getParameter(eD.g.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ED=cD[aD])&&void 0!==ED?ED:`0x${aD.toString(16)}`} clear ${kD}${516===aD||518===aD?" (reverse-Z)":""}, samples ${String(DD.getParameter(eD.g.SAMPLES))}, ${mD}`
        }(DD)));
        const aD = DD.getError();
        aD !== eD.g.NO_ERROR && pD.gl < fD.b && (pD.gl++, MD(`GL error 0x${aD.toString(16)} after program ${(0,eD.M)(kD)}'s first terrain draw (${ED})`))
      }
      const ID = eD.D.pendingCheck;
      null !== ID && (ID.terrainDraws++, ID.draws.length < fD.f && ND(DD, mD, kD, ED, vD, nD))
    }
    let nE = !1;
    const sE = new WeakSet;
    var IE = aD(7659),
      uE = aD(8284);
    const yE = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let SE = !1;
    const CE = new WeakSet,
      FE = new WeakMap,
      jE = new WeakMap,
      VE = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let eE = 0,
      bE = !1,
      WE = null,
      wE = {
        draws: 0,
        faces: 0
      };

    function ME(DD) {
      const ED = globalThis[DD];
      return null === ED || void 0 === ED ? void 0 : ED.prototype
    }

    function AE(DD) {
      return DD && "function" === typeof DD[Symbol.iterator] ? [...DD].sort().join(" ") : ""
    }

    function PE(DD, ED) {
      const aD = null !== DD && void 0 !== DD ? DD : {},
        cD = null !== ED && void 0 !== ED ? ED : Object.keys(Object.getPrototypeOf(aD)).concat(Object.keys(aD));
      return [...new Set(cD)].filter((DD => "number" === typeof aD[DD])).map((DD => `${DD} ${String(aD[DD])}`)).join(", ")
    }

    function NE(DD, ED) {
      var aD;
      const cD = null !== (aD = ED.vertex) && void 0 !== aD ? aD : {};
      if (cD.module && CE.has(cD.module)) {
        var mD;
        const aD = String(null !== (mD = cD.entryPoint) && void 0 !== mD ? mD : "");
        if (aD.startsWith("vs_packed") && FE.set(DD, aD), !bE) {
          var kD, TD, vD, nD, sD;
          bE = !0;
          const DD = null !== (kD = ED.depthStencil) && void 0 !== kD ? kD : {},
            cD = null !== (TD = ED.multisample) && void 0 !== TD ? TD : {},
            mD = String(null !== (vD = DD.depthCompare) && void 0 !== vD ? vD : "");
          MD(`WebGPU terrain pipeline ${aD}: depth ${String(null!==(nD=DD.format)&&void 0!==nD?nD:"none")} ${mD}${mD.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(sD=cD.count)&&void 0!==sD?sD:1)}`)
        }
      }
    }

    function GE(DD) {
      (0, fD.j)(DD, "setPipeline", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return jE.set(this, aD[0]), (0, fD.g)(DD, this, aD)
      }));
      for (const ED of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, fD.j)(DD, ED, (DD => function() {
        const aD = jE.get(this),
          cD = aD ? FE.get(aD) : void 0;
        for (var mD = arguments.length, kD = new Array(mD), TD = 0; TD < mD; TD++) kD[TD] = arguments[TD];
        return void 0 !== cD && tE(ED, cD, kD), (0, fD.g)(DD, this, kD)
      }))
    }

    function tE(DD, ED, aD) {
      var cD;
      (wE.draws++, "draw" === DD || "drawIndexed" === DD) && (wE.faces += aD[0] * (null !== (cD = aD[1]) && void 0 !== cD ? cD : 1) / 6);
      if (null !== WE && WE.length < fD.f) {
        const cD = ("draw" === DD ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === DD ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ED, cD) => {
          const mD = DD.endsWith("Indirect") ? aD[1] : aD[cD];
          return `${ED} ${String(null!==mD&&void 0!==mD?mD:"instances"===ED?1:0)}`
        }));
        WE.push(`  ${ED} ${DD} ${cD.join(" ")}`)
      }
    }

    function KE() {
      if (SE || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      SE = !0, (0, fD.j)(ME("GPU"), "requestAdapter", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return (0, fD.g)(DD, this, aD).then((DD => {
          var ED;
          DD ? function(DD) {
            var ED;
            const aD = null !== (ED = DD.info) && void 0 !== ED ? ED : {};
            MD(`WebGPU adapter ${["vendor","architecture","device","description"].map((DD=>{var ED;return`${DD} "${String(null!==(ED=aD[DD])&&void 0!==ED?ED:"")}"`})).join(" ")}${DD.isFallbackAdapter?" (fallback)":""}`), MD(`WebGPU adapter features ${AE(DD.features)}`), MD(`WebGPU adapter limits ${PE(DD.limits,yE)}`), AD(`WebGPU adapter all limits ${PE(DD.limits,null)}`)
          }(DD) : MD(`WebGPU requestAdapter(${JSON.stringify(null!==(ED=aD[0])&&void 0!==ED?ED:{})}) gave none`);
          return DD
        }))
      })), (0, fD.j)(ME("GPUAdapter"), "requestDevice", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return (0, fD.g)(DD, this, aD).then((DD => (function(DD) {
          MD(`WebGPU device features ${AE(DD.features)}`), MD(`WebGPU device limits ${PE(DD.limits,yE)}`), DD.addEventListener("uncapturederror", (DD => {
            if (VE.uncaptured < fD.b) {
              var ED, aD, cD;
              VE.uncaptured++;
              const mD = DD.error;
              MD(`WebGPU uncaptured ${null!==(ED=null===mD||void 0===mD||null===(aD=mD.constructor)||void 0===aD?void 0:aD.name)&&void 0!==ED?ED:"error"}: ${PD(String(null!==(cD=null===mD||void 0===mD?void 0:mD.message)&&void 0!==cD?cD:""),600)}`)
            }
          }));
          const ED = DD.lost;
          null === ED || void 0 === ED || ED.then((DD => {
            var ED;
            MD(`WebGPU device lost (${String(DD.reason)}): ${PD(String(null!==(ED=DD.message)&&void 0!==ED?ED:""),600)}`)
          }))
        }(DD), DD)), (DD => {
          throw MD(`WebGPU requestDevice failed: ${String(DD)}`), DD
        }))
      }));
      const DD = ME("GPUDevice");
      (0, fD.j)(DD, "createShaderModule", (DD => function() {
        for (var ED, aD, cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
        const TD = (0, fD.g)(DD, this, mD);
        return function(DD, ED) {
          const aD = ED.includes("decodeQuad");
          aD && CE.add(DD);
          const cD = DD.getCompilationInfo;
          null === cD || void 0 === cD || cD.call(DD).then((DD => {
            if (0 === DD.messages.length && !aD) return;
            const ED = {};
            for (const aD of DD.messages) {
              var cD;
              ED[String(aD.type)] = (null !== (cD = ED[String(aD.type)]) && void 0 !== cD ? cD : 0) + 1
            }
            const mD = DD.messages.map((DD => `${String(DD.type)} ${String(DD.lineNum)}:${String(DD.linePos)} ${String(DD.message)}`)).join("\n");
            VE.compile < fD.b && (VE.compile++, MD(`WebGPU ${aD?"terrain ":""}shader module compiled: ${JSON.stringify(ED)}${mD?` first: ${PD(mD.split("\n")[0],300)}`:""}`)), mD && AD(`WebGPU shader module messages:\n${PD(mD)}`)
          }))
        }(TD, String(null !== (ED = (null !== (aD = mD[0]) && void 0 !== aD ? aD : {}).code) && void 0 !== ED ? ED : "")), TD
      })), (0, fD.j)(DD, "createRenderPipeline", (DD => function() {
        for (var ED, aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        const kD = (0, fD.g)(DD, this, cD);
        return NE(kD, null !== (ED = cD[0]) && void 0 !== ED ? ED : {}), kD
      })), (0, fD.j)(DD, "createRenderPipelineAsync", (DD => function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return (0, fD.g)(DD, this, aD).then((DD => {
          var ED;
          return NE(DD, null !== (ED = aD[0]) && void 0 !== ED ? ED : {}), DD
        }), (DD => {
          var ED;
          throw function(DD, ED) {
            var aD, cD, mD;
            if (VE.rejected >= fD.b) return;
            VE.rejected++;
            const {
              reason: kD,
              message: TD
            } = null !== ED && void 0 !== ED ? ED : {}, vD = String(null !== (aD = (null !== (cD = DD.vertex) && void 0 !== cD ? cD : {}).entryPoint) && void 0 !== aD ? aD : "");
            MD(`WebGPU pipeline "${String(null!==(mD=DD.label)&&void 0!==mD?mD:"")}" ${vD} rejected (${String(null!==kD&&void 0!==kD?kD:"no reason")}): ${PD(String(null!==TD&&void 0!==TD?TD:ED),600)}`)
          }(null !== (ED = aD[0]) && void 0 !== ED ? ED : {}, DD), DD
        }))
      })), (0, fD.j)(ME("GPUCanvasContext"), "configure", (DD => function() {
        for (var ED, aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        const kD = null !== (ED = cD[0]) && void 0 !== ED ? ED : {};
        var TD, vD;
        eE++ < 3 && MD(`WebGPU canvas ${String(kD.format)} ${String(null!==(TD=kD.colorSpace)&&void 0!==TD?TD:"srgb")} alpha ${String(null!==(vD=kD.alphaMode)&&void 0!==vD?vD:"opaque")}`);
        return (0, fD.g)(DD, this, cD)
      })), GE(ME("GPURenderPassEncoder")), GE(ME("GPURenderBundleEncoder"))
    }
    const HE = 1e4,
      QE = 6e4,
      rE = 5e3,
      qE = 3e3,
      BE = 100;
    let JE = null,
      RE = !1,
      XE = {
        ...IE.e
      },
      oE = !1,
      LE = null,
      xE = 0,
      iE = () => {};
    const zE = new Promise((DD => {
      iE = DD
    }));

    function fE() {
      var DD;
      RE || (RE = !0, XE = Object.assign(window.bloxdRenderDebug ??= {
        ...IE.e
      }, {
        faceCull: "0" === (0, kD.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (DD = (0, kD.l)("adrenoProbe")) && void 0 !== DD ? DD : ""
      }), MD("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), lD || "undefined" === typeof window || (lD = !0, "undefined" !== typeof WebGL2RenderingContext && cE(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && cE(WebGLRenderingContext.prototype, !1)), KE(), (0, kD.b)("renderProbe", (() => {
        gE("console")
      })), UE(), setInterval(OE, rE))
    }

    function lE(DD) {
      var ED, aD;
      fE(), JE = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== ED ? ED : null;
      const cD = `, renderer param ${null!==(aD=(0,kD.l)("renderer"))&&void 0!==aD?aD:"none"}, faceCull ${"0"===XE.faceCull?"off (whole parts)":"on"}, adrenoProbe ${XE.adrenoProbe||"none"}`;
      MD(`${(0,uE.c)(DD)}${null===DD?"":cD}`)
    }

    function hE() {
      const DD = performance.now(),
        ED = YE(zE, HE, QE).then((ED => gE(`${Math.round((performance.now()-DD)/1e3)} s after playable${ED?"":", no terrain drawn yet"}`)));
      (0, mD.b)(MD, (async () => {
        await ED, await LE
      }))
    }
    async function YE(DD, ED, aD) {
      const mD = (0, cD.e)(aD).then((() => !1));
      return await (0, cD.e)(ED), Promise.race([DD.then((() => !0)), mD])
    }

    function UE() {
      requestAnimationFrame((() => {
        xE++, UE()
      }))
    }

    function pE() {
      var DD, ED, aD;
      if (oE) return;
      (oE = !0, MD(`renderer caps ${null!==(DD=XE.caps)&&void 0!==DD?DD:"(not noted)"}; terrain fetch ${null!==(ED=XE.fetch)&&void 0!==ED?ED:"(not noted)"}`), XE.adrenoProbe) && MD(`adrenoProbe ${XE.adrenoProbe} asked; in force (storage fetch only): ${null!==(aD=XE.probe)&&void 0!==aD?aD:"(not noted)"}`);
      const cD = eD.D.context;
      if (cD) {
        for (const DD of function(DD) {
            var ED;
            const aD = [],
              cD = DD.getExtension("WEBGL_debug_renderer_info"),
              mD = cD ? DD.getParameter(cD.UNMASKED_VENDOR_WEBGL) : "(masked)",
              kD = cD ? DD.getParameter(cD.UNMASKED_RENDERER_WEBGL) : "(masked)";
            aD.push(`GL ${String(DD.getParameter(DD.VERSION))} | ${String(DD.getParameter(DD.SHADING_LANGUAGE_VERSION))} | ${String(DD.getParameter(DD.VENDOR))} / ${String(DD.getParameter(DD.RENDERER))}`), aD.push(`GL unmasked ${mD} / ${kD}`);
            const TD = [
              ["MAX_TEXTURE_SIZE", DD.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", DD.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", DD.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", DD.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", DD.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", DD.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", DD.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in DD && TD.push(["MAX_UNIFORM_BLOCK_SIZE", DD.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", DD.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", DD.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", DD.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), aD.push(`GL limits ${TD.map((ED=>{let[aD,cD]=ED;return`${aD} ${String(DD.getParameter(cD))}`})).join(", ")}`);
            const vD = (ED, aD) => {
              const cD = DD.getShaderPrecisionFormat(ED, DD.HIGH_FLOAT),
                mD = DD.getShaderPrecisionFormat(ED, DD.HIGH_INT);
              return `${aD} highp float ${cD?`${cD.rangeMin}/${cD.rangeMax}/${cD.precision}`:"?"} int ${mD?`${mD.rangeMin}/${mD.rangeMax}/${mD.precision}`:"?"}`
            };
            aD.push(`GL precision ${vD(DD.VERTEX_SHADER,"VS")}, ${vD(DD.FRAGMENT_SHADER,"FS")}`);
            const nD = DD.getContextAttributes();
            return aD.push(`GL context ${JSON.stringify(nD)} drawingBuffer ${DD.drawingBufferWidth}x${DD.drawingBufferHeight}${"drawingBufferFormat"in DD?` format 0x${Number(DD.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in DD?` ${String(DD.drawingBufferColorSpace)}`:""}`), aD.push(`GL extensions ${(null!==(ED=DD.getSupportedExtensions())&&void 0!==ED?ED:[]).join(" ")}`), aD
          }(cD)) MD(DD);
        ! function() {
          if (!eD.D.context) return;
          let DD = 0,
            ED = 0;
          for (const [aD, cD] of eD.H) !cD.gl.isContextLost() && cD.gl.isProgram(aD) && (ED++, TE(cD.gl, aD, cD), null !== cD.terrain && DD++);
          MD(`programs: ${ED} live of ${eD.H.length} linked, ${DD} packed terrain; CPU page copies ${Math.round(eD.D.shadowBytes/1048576)} MiB (${eD.D.uncopied} over budget)`)
        }()
      }
    }

    function gE(DD) {
      return LE ??= async function(DD) {
        pE(), "webgpu" === JE ? (ZE(), "1" === XE.slotCheck && MD("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), XE.slotCheck = "1", await
          function(DD) {
            if (null !== WE) return Promise.resolve();
            const ED = [];
            return WE = ED, new Promise((aD => {
              setTimeout((() => {
                WE = null, MD(`WebGPU draw ranges (${DD}): ${ED.length} terrain draws recorded in a second (first ${fD.f}; bundles replay without new ones)`);
                for (const DD of ED) MD(DD);
                aD()
              }), 1e3)
            }))
          }(DD), await async function() {
            if (await (0, IE.m)(XE, "slotCheck", ["1"], qE, BE), "1" === XE.slotCheck) return void MD(`slot check: no answer in ${qE} ms (only the storage fetch has one; a later answer logs on its own)`);
            ZE()
          }()) : await zD(DD);
        MD(`check (${DD}) done: bloxdDebug.save() downloads it all`)
      }(DD).catch((ED => {
        MD(`check (${DD}) failed: ${String(ED)}`)
      })).finally((() => {
        LE = null
      })), LE
    }

    function ZE() {
      void 0 !== XE.slotCheck && "1" !== XE.slotCheck && (MD(XE.slotCheck), delete XE.slotCheck)
    }

    function OE() {
      const DD = DD => xE ? (DD / xE).toFixed(1) : "0",
        ED = function() {
          const DD = wE;
          return wE = {
            draws: 0,
            faces: 0
          }, DD
        }(),
        aD = function() {
          const DD = gD;
          return gD = {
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
          }, DD
        }(),
        cD = function() {
          const DD = ZD;
          return ZD = {
            buffer: 0,
            texture: 0
          }, DD
        }();
      ZE(), ("webgpu" === JE ? ED.draws : aD.inst.draws + aD.tex.draws) > 0 && iE();
      const mD = "webgpu" === JE ? [`terrain ${DD(ED.draws)} draws ${DD(ED.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((DD => aD[DD].draws > 0)).map((ED => `${ED} ${DD(aD[ED].draws)} draws ${DD(aD[ED].faces)} faces a frame`));
      MD(`${xE} frames: ${mD.join(", ")||"no draws"}; uploaded ${Math.round(cD.buffer/1024)} KiB to buffers, ${Math.round(cD.texture/1024)} KiB to data textures`), xE = 0
    }
  },
  8272: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => WD,
      D: () => wD,
      E: () => PD,
      H: () => eD,
      L: () => kD,
      M: () => VD,
      P: () => bD,
      b: () => nD,
      c: () => sD,
      d: () => ID,
      g: () => cD,
      h: () => FD,
      i: () => vD,
      l: () => uD,
      n: () => yD,
      o: () => mD,
      p: () => SD,
      s: () => jD,
      v: () => TD,
      z: () => CD
    });
    const cD = {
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
      mD = "_vs2fs_location0";

    function kD(DD) {
      return DD.replace(`\nvec3 ${mD} = vec3(0);\n`, `\nout vec3 ${mD};\n`)
    }
    const TD = 0,
      vD = 4,
      nD = 6,
      sD = [0, 1, 2, 0, 2, 3],
      ID = 2048,
      uD = 4,
      yD = 256,
      SD = 64,
      CD = 268435456,
      FD = 65536,
      jD = /^#version [^\n]*\/\/ program (\S+)$/m;

    function VD(DD) {
      return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
    }
    const eD = [],
      bD = new WeakMap,
      WD = new WeakMap,
      wD = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let MD = 1;
    const AD = new WeakMap;

    function PD(DD) {
      if (null === DD) return 0;
      let ED = AD.get(DD);
      return void 0 === ED && (ED = MD++, AD.set(DD, ED)), ED
    }
  },
  8277: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD,
      g: () => TD,
      j: () => vD
    });
    var cD = aD(8279);
    const mD = 20,
      kD = 24,
      TD = Reflect.apply;

    function vD(DD, ED, aD) {
      if (!DD) return;
      const mD = DD[ED];
      if ("function" === typeof mD) {
        const kD = aD(mD);
        DD[ED] = kD, (0, cD.l)(kD, mD)
      }
    }
  },
  8284: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(6582);

    function mD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.g)();
      if (null === DD) return "backend: none picked (no renderer build)";
      const mD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none",
        kD = null !== (ED = DD.featureLevel) && void 0 !== ED ? ED : DD.adapter ? "core" : "none",
        TD = null === aD ? "" : `, android_compat_webgpu_v1 ${aD}`;
      return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${mD}, featureLevel ${kD}${TD}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);