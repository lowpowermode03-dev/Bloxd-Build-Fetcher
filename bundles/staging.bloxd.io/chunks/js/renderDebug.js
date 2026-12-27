export const id = 66;
export const ids = [66];
export const modules = {
  8073: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ
    });
    var aZ = QZ(20),
      sZ = QZ(23),
      GZ = QZ(1608),
      pZ = QZ(2275);
    const yZ = 3e4,
      rZ = 1e3;

    function NZ() {
      return "visible" === document.visibilityState && "inGame" === aZ.e.get("gameState") && (0, GZ.v)()
    }

    function gZ(ZZ, fZ) {
      (0, pZ.m)() || function(ZZ, fZ, QZ) {
        let aZ = 0;
        const sZ = setInterval((() => {
          fZ() && (aZ += rZ, aZ >= ZZ && (clearInterval(sZ), QZ()))
        }), rZ)
      }(yZ, NZ, (() => {
        fZ().then((() => {
          ZZ(`saved for the player after ${yZ/1e3} s of play`), (0, pZ.x)(), sZ.l.jI("chat", {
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
  8067: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      installRenderDebug: () => Tf,
      renderDebugPlayable: () => mf,
      startRenderDebug: () => Rf,
      waitForDraw: () => lf
    });
    var aZ = QZ(2505),
      sZ = QZ(8073),
      GZ = QZ(2275);
    const pZ = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function yZ(ZZ) {
      return 7 & ZZ
    }

    function rZ(ZZ) {
      return ZZ >>> 11 & 1
    }

    function NZ(ZZ) {
      return [1 + (ZZ >>> 18 & 63), 1 + (ZZ >>> 24 & 63)]
    }
    const gZ = 9 / 16,
      IZ = 7 / 16,
      CZ = 9 / 16;

    function KZ(ZZ, fZ) {
      const [QZ, , aZ] = ZZ, sZ = yZ(aZ), GZ = function(ZZ, fZ, QZ) {
        return fZ + (1 === (22 >>> ZZ & 1) ? 4 - QZ : QZ) & 3
      }(sZ, rZ(aZ), fZ), pZ = sZ >>> 1, [KZ, vZ] = NZ(QZ), uZ = 1 === GZ || 2 === GZ ? KZ : 0, qZ = GZ >= 2 ? vZ : 0, zZ = [63 & QZ, QZ >>> 6 & 63, QZ >>> 12 & 63], hZ = [...zZ];
      return hZ[2 === pZ ? 0 : 2] += uZ, hZ[1 === pZ ? 0 : 1] += qZ, hZ[1] += function(ZZ, fZ, QZ) {
          if (ZZ >>> 21 & 1) return 0;
          const aZ = fZ >>> 1 !== 1;
          return (aZ ? QZ >= 2 : 2 === fZ) ? -(ZZ >>> 12 & 15) / 16 : aZ ? (ZZ >>> 24 & 15) / 16 : 0
        }(aZ, sZ, GZ),
        function(ZZ, fZ, QZ, aZ) {
          if (0 === (ZZ >>> 21 & 1)) return;
          const sZ = ZZ >>> 25 & 15;
          if (0 !== sZ) {
            const GZ = 3 === (ZZ >>> 22 & 3),
              pZ = GZ ? (3 + 2 * (3 & sZ)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & sZ],
              yZ = GZ ? (5 + 2 * (sZ >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][sZ >>> 2],
              rZ = (ZZ >>> 22 & 1 ? fZ >>> 1 === 2 : 1 === (ZZ >>> 24 & 1)) ? 0 : 2;
            aZ[rZ] = QZ[rZ] + (aZ[rZ] > QZ[rZ] ? yZ : pZ)
          }
          if (ZZ >>> 22 & 1) aZ[fZ >>> 1] += 0 === (1 & fZ) ? gZ : -gZ;
          else if (ZZ >>> 23 & 1) {
            const fZ = ZZ >>> 24 & 1 ? 2 : 0;
            aZ[fZ] = QZ[fZ] + (aZ[fZ] > QZ[fZ] ? CZ : IZ)
          }
        }(aZ, sZ, zZ, hZ), hZ
    }

    function vZ(ZZ) {
      const fZ = Math.max(...NZ(ZZ[0]));
      return 1 === fZ ? "1" : fZ <= 4 ? "2-4" : fZ <= 16 ? "5-16" : "17-64"
    }
    const uZ = 16;

    function qZ(ZZ) {
      let fZ = 2166136261;
      for (let QZ = 0; QZ < ZZ.length; QZ++) fZ = Math.imul(fZ ^ ZZ[QZ], 16777619);
      return fZ >>> 0
    }

    function zZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const aZ = Math.max(0, fZ - QZ),
        sZ = Math.min(ZZ.length, fZ + QZ),
        GZ = [];
      for (let pZ = aZ; pZ < sZ; pZ++) {
        const QZ = ZZ[pZ].toString(16).padStart(2, "0");
        GZ.push(pZ === fZ ? `[${QZ}]` : QZ)
      }
      return GZ.join(" ")
    }
    var hZ = QZ(8082);
    class oZ {
      constructor(ZZ, fZ) {
        this.print = ZZ, this.now = fZ, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ZC = [], this.dropped = 0
      }
      line(ZZ) {
        const fZ = this.now();
        if (fZ - this.second >= 1e3 && (this.second = fZ, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ZZ);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ZZ} (the last line here: the rest go to bloxdDebug.save())` : ZZ)
      }
      keep(ZZ) {
        this.sections++, this.store(ZZ)
      }
      store(ZZ) {
        this.ZC.push(`${new Date(Date.now()).toISOString()} ${ZZ}`), this.ZC.length > 2e4 && (this.ZC.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ZC].join("\n")
      }
    }
    let nZ = null;

    function JZ() {
      if (null === nZ) {
        const ZZ = new oZ((ZZ => {
          (0, GZ.i)("render", ZZ)
        }), (() => performance.now()));
        (0, GZ.g)("render", (() => ZZ.dump())), nZ = ZZ
      }
      return nZ
    }

    function cZ(ZZ) {
      JZ().line(ZZ)
    }

    function bZ(ZZ) {
      JZ().keep(ZZ)
    }

    function AZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ZZ.length <= fZ ? ZZ : `${ZZ.slice(0,fZ)}... (${ZZ.length-fZ} more characters)`
    }

    function WZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = hZ.Q.pendingCheck;
      if (null === pZ) return;
      const yZ = "undefined" !== typeof WebGL2RenderingContext && ZZ instanceof WebGL2RenderingContext,
        rZ = {
          gl: ZZ,
          program: QZ,
          call: aZ,
          PC: sZ,
          instances: GZ,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (pZ.draws.push(rZ), yZ) try {
        const aZ = function(ZZ) {
          const fZ = [],
            QZ = new Map,
            aZ = Math.min(16, ZZ.getParameter(hZ.n.MAX_VERTEX_ATTRIBS));
          for (let sZ = 0; sZ < aZ; sZ++) {
            if (!ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const aZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              GZ = ZZ.getVertexAttribOffset(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_POINTER),
              pZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_STRIDE),
              yZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_SIZE),
              rZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_TYPE),
              NZ = "VERTEX_ATTRIB_ARRAY_INTEGER" in ZZ && ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_INTEGER),
              gZ = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ZZ ? ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            QZ.set(sZ, {
              buffer: aZ,
              offset: GZ,
              stride: pZ
            }), fZ.push(`@${sZ} buf#${(0,hZ.T)(aZ)} +${GZ} stride ${pZ} ${yZ}x0x${rZ.toString(16)}${NZ?" int":""} div ${gZ}`)
          }
          return {
            lines: fZ,
            byLocation: QZ
          }
        }(ZZ);
        if (rZ.attributes = aZ.lines, "inst" === QZ.terrain) {
          const {
            group: sZ,
            chunk: yZ
          } = function(ZZ, fZ, QZ) {
            const aZ = fZ.get(hZ.e),
              sZ = ZZ.getVertexAttrib(hZ.e, hZ.n.CURRENT_VERTEX_ATTRIB),
              GZ = aZ ? `+${aZ.offset}` : sZ ? Array.from(sZ).slice(0, 3).join(",") : "?";
            let pZ = QZ.groups.get(GZ);
            return void 0 === pZ && (pZ = QZ.groups.size, QZ.groups.set(GZ, pZ)), {
              group: pZ,
              chunk: GZ
            }
          }(ZZ, aZ.byLocation, pZ);
          rZ.group = sZ, rZ.chunk = yZ;
          for (const ZZ of [hZ.G, hZ.q]) {
            var NZ;
            const fZ = null === (NZ = aZ.byLocation.get(ZZ)) || void 0 === NZ ? void 0 : NZ.buffer;
            fZ && rZ.pages.push({
              kind: "buf",
              buffer: fZ
            })
          }! function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            const yZ = aZ.get(hZ.G),
              rZ = pZ.parts.get(GZ);
            if (void 0 === rZ && pZ.parts.size >= hZ.t) return;
            const NZ = Math.min(sZ, hZ.B, hZ.w - (null !== rZ && void 0 !== rZ ? rZ : 0));
            if (null === yZ || void 0 === yZ || !yZ.buffer || NZ <= 0) return;
            const gZ = SZ(ZZ, fZ, QZ);
            if (!gZ) return;
            const IZ = yZ.stride || 12,
              CZ = dZ(ZZ, yZ.buffer, yZ.offset, (NZ - 1) * IZ + 12),
              KZ = new DataView(CZ.buffer),
              vZ = function(ZZ, fZ) {
                const QZ = function(ZZ) {
                    const fZ = iZ.get(ZZ);
                    if (void 0 !== fZ && (null === fZ || ZZ.isProgram(fZ))) return fZ;
                    hZ.Q.inProbe = !0;
                    let QZ = null;
                    try {
                      QZ = LZ(ZZ, EZ, tZ, "fed", "the record feed")
                    } finally {
                      hZ.Q.inProbe = !1
                    }
                    return iZ.set(ZZ, QZ), QZ
                  }(ZZ),
                  aZ = QZ ? XZ(ZZ, QZ, fZ, (() => {
                    ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 1, fZ)
                  }), "decode probe input (the record feed)") : null;
                return aZ ? new Uint32Array(aZ.buffer) : null
              }(ZZ, NZ);
            vZ || pZ.fed.failed++;
            const uZ = XZ(ZZ, gZ, 4 * NZ, (() => {
              ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 4, NZ)
            }));
            if (!uZ) return;
            pZ.parts.set(GZ, (null !== rZ && void 0 !== rZ ? rZ : 0) + NZ);
            for (let qZ = 0; qZ < NZ; qZ++) {
              const ZZ = qZ * IZ,
                fZ = [KZ.getUint32(ZZ, !0), KZ.getUint32(ZZ + 4, !0), KZ.getUint32(ZZ + 8, !0)],
                QZ = vZ ? [vZ[3 * qZ], vZ[3 * qZ + 1], vZ[3 * qZ + 2]] : fZ;
              vZ && (pZ.fed.records++, QZ.some(((ZZ, QZ) => ZZ !== fZ[QZ])) && (pZ.fed.differing++, pZ.fed.first.length < 8 && pZ.fed.first.push(`part ${GZ} instance ${qZ}: fed ${QZ.map(VZ).join(" ")} buffer ${fZ.map(VZ).join(" ")}`)));
              for (let aZ = 0; aZ < 4; aZ++) {
                const ZZ = 3 * (4 * qZ + aZ);
                pZ.vertices.push({
                  record: QZ,
                  slot: aZ,
                  group: GZ,
                  gpu: [uZ[ZZ], uZ[ZZ + 1], uZ[ZZ + 2]]
                })
              }
            }
          }(ZZ, fZ, QZ, aZ.byLocation, GZ, sZ, pZ)
        } else {
          const aZ = HZ(ZZ, fZ, 16),
            GZ = HZ(ZZ, fZ, 8);
          for (const ZZ of [aZ, GZ]) ZZ && rZ.pages.push({
            kind: "tex",
            texture: ZZ
          });
          aZ && function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            if (GZ.parts.size >= hZ.t) return;
            const pZ = SZ(ZZ, fZ, QZ);
            if (!pZ) return;
            let yZ = 6 * hZ.w;
            const rZ = [];
            for (const [KZ, vZ] of sZ) {
              const ZZ = Math.min(vZ, yZ, Math.max(6, 6 * Math.floor(hZ.w / sZ.length)));
              ZZ > 0 && (rZ.push([KZ, ZZ]), yZ -= ZZ)
            }
            const NZ = rZ.reduce(((ZZ, fZ) => {
                let [, QZ] = fZ;
                return ZZ + QZ
              }), 0),
              gZ = XZ(ZZ, pZ, NZ, (() => {
                for (const [fZ, QZ] of rZ) ZZ.drawArrays(hZ.n.POINTS, fZ, QZ)
              }));
            if (!gZ) return;
            let IZ = 0;
            for (const [KZ, vZ] of rZ) {
              const fZ = Math.floor(KZ / 6),
                QZ = Math.floor((KZ + vZ - 1) / 6) - fZ + 1,
                sZ = PZ(ZZ, aZ, hZ.k, fZ, QZ);
              for (let ZZ = KZ; ZZ < KZ + vZ; ZZ++, IZ++) {
                var CZ;
                const QZ = 4 * (Math.floor(ZZ / 6) - fZ),
                  aZ = [sZ[QZ], sZ[QZ + 1], sZ[QZ + 2]];
                GZ.parts.set(sZ[QZ + 3], (null !== (CZ = GZ.parts.get(sZ[QZ + 3])) && void 0 !== CZ ? CZ : 0) + (ZZ % 6 === 0 ? 1 : 0)), GZ.vertices.push({
                  record: aZ,
                  slot: hZ.g[ZZ % 6],
                  group: sZ[QZ + 3],
                  gpu: [gZ[3 * IZ], gZ[3 * IZ + 1], gZ[3 * IZ + 2]]
                })
              }
            }
          }(ZZ, fZ, QZ, aZ, sZ, pZ)
        }
      } catch (gZ) {
        cZ(`decode probe failed on program ${(0,hZ.cb)(QZ)}: ${String(gZ)}`)
      }
    }

    function SZ(ZZ, fZ, QZ) {
      if (void 0 !== QZ.probe) return QZ.probe && eZ(ZZ, fZ, QZ.probe), QZ.probe;
      QZ.probe = null, hZ.Q.inProbe = !0;
      try {
        QZ.probe = function(ZZ, fZ) {
          return LZ(ZZ, (0, hZ._)(fZ.vertex), fZ.fragment, hZ.A, `program ${(0,hZ.cb)(fZ)}'s twin`)
        }(ZZ, QZ)
      } finally {
        hZ.Q.inProbe = !1
      }
      return QZ.probe && eZ(ZZ, fZ, QZ.probe), QZ.probe
    }

    function LZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = [ZZ.createShader(hZ.n.VERTEX_SHADER), ZZ.createShader(hZ.n.FRAGMENT_SHADER)],
        pZ = ZZ.createProgram();
      if (!pZ || !GZ[0] || !GZ[1]) return null;
      ZZ.shaderSource(GZ[0], fZ), ZZ.shaderSource(GZ[1], QZ);
      for (const rZ of GZ) ZZ.compileShader(rZ), ZZ.attachShader(pZ, rZ);
      ZZ.transformFeedbackVaryings(pZ, [aZ], hZ.n.INTERLEAVED_ATTRIBS), ZZ.linkProgram(pZ);
      for (const rZ of GZ) ZZ.deleteShader(rZ);
      var yZ;
      return ZZ.getProgramParameter(pZ, hZ.n.LINK_STATUS) ? pZ : (cZ(`decode probe: ${sZ} failed to link: ${AZ(null!==(yZ=ZZ.getProgramInfoLog(pZ))&&void 0!==yZ?yZ:"",300)}`), ZZ.deleteProgram(pZ), null)
    }

    function eZ(ZZ, fZ, QZ) {
      const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORM_BLOCKS);
      for (let yZ = 0; yZ < aZ; yZ++) {
        const aZ = ZZ.getActiveUniformBlockName(fZ, yZ),
          sZ = null === aZ ? hZ.n.INVALID_INDEX : ZZ.getUniformBlockIndex(QZ, aZ);
        sZ !== hZ.n.INVALID_INDEX && ZZ.uniformBlockBinding(QZ, sZ, ZZ.getActiveUniformBlockParameter(fZ, yZ, hZ.n.UNIFORM_BLOCK_BINDING))
      }
      const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM);
      ZZ.useProgram(QZ);
      const GZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
        pZ = ZZ.getActiveUniforms(fZ, [...Array(GZ).keys()], hZ.n.UNIFORM_BLOCK_INDEX);
      for (let yZ = 0; yZ < GZ; yZ++) {
        const aZ = ZZ.getActiveUniform(fZ, yZ);
        if (!aZ || -1 !== pZ[yZ]) continue;
        const sZ = aZ.name.replace(/\[0\]$/, "");
        for (let GZ = 0; GZ < aZ.size; GZ++) {
          const pZ = aZ.size > 1 ? `${sZ}[${GZ}]` : aZ.name,
            yZ = ZZ.getUniformLocation(fZ, pZ),
            rZ = ZZ.getUniformLocation(QZ, pZ);
          yZ && rZ && MZ(ZZ, rZ, aZ.type, ZZ.getUniform(fZ, yZ))
        }
      }
      ZZ.useProgram(sZ)
    }

    function MZ(ZZ, fZ, QZ, aZ) {
      const sZ = ArrayBuffer.isView(aZ) ? Array.from(aZ) : [Number(aZ)];
      switch (QZ) {
        case hZ.n.FLOAT:
          return void ZZ.uniform1f(fZ, sZ[0]);
        case hZ.n.FLOAT_VEC2:
          return void ZZ.uniform2fv(fZ, sZ);
        case hZ.n.FLOAT_VEC3:
          return void ZZ.uniform3fv(fZ, sZ);
        case hZ.n.FLOAT_VEC4:
          return void ZZ.uniform4fv(fZ, sZ);
        case hZ.n.FLOAT_MAT3:
          return void ZZ.uniformMatrix3fv(fZ, !1, sZ);
        case hZ.n.FLOAT_MAT4:
          return void ZZ.uniformMatrix4fv(fZ, !1, sZ);
        case hZ.n.UNSIGNED_INT:
          return void ZZ.uniform1ui(fZ, sZ[0]);
        case hZ.n.UNSIGNED_INT_VEC2:
          return void ZZ.uniform2uiv(fZ, sZ);
        case hZ.n.UNSIGNED_INT_VEC3:
          return void ZZ.uniform3uiv(fZ, sZ);
        case hZ.n.UNSIGNED_INT_VEC4:
          return void ZZ.uniform4uiv(fZ, sZ);
        case hZ.n.INT_VEC2:
          return void ZZ.uniform2iv(fZ, sZ);
        case hZ.n.INT_VEC3:
          return void ZZ.uniform3iv(fZ, sZ);
        case hZ.n.INT_VEC4:
          return void ZZ.uniform4iv(fZ, sZ);
        default:
          ZZ.uniform1i(fZ, sZ[0])
      }
    }

    function XZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const GZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
        pZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BINDING),
        yZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        rZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
        NZ = ZZ.isEnabled(hZ.n.RASTERIZER_DISCARD),
        gZ = ZZ.createTransformFeedback(),
        IZ = ZZ.createBuffer();
      hZ.Q.inProbe = !0;
      try {
        const GZ = ZZ.getError();
        GZ !== hZ.n.NO_ERROR && cZ(`GL error 0x${GZ.toString(16)} pending before the decode probe (the renderer's)`), ZZ.useProgram(fZ), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, gZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, IZ), ZZ.bufferData(hZ.n.TRANSFORM_FEEDBACK_BUFFER, 12 * QZ, hZ.n.STREAM_READ), ZZ.bindBufferBase(hZ.n.TRANSFORM_FEEDBACK_BUFFER, 0, IZ), ZZ.enable(hZ.n.RASTERIZER_DISCARD), ZZ.beginTransformFeedback(hZ.n.POINTS), aZ(), ZZ.endTransformFeedback(), ZZ.bindBufferBase(hZ.n.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const pZ = ZZ.getError();
        if (pZ !== hZ.n.NO_ERROR) return cZ(`${sZ}: GL error 0x${pZ.toString(16)} on the feedback draw`), null;
        const yZ = new Float32Array(3 * QZ);
        return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, IZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, 0, yZ), yZ
      } finally {
        NZ || ZZ.disable(hZ.n.RASTERIZER_DISCARD), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, pZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, yZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, rZ), ZZ.deleteTransformFeedback(gZ), ZZ.deleteBuffer(IZ), ZZ.useProgram(GZ), hZ.Q.inProbe = !1
      }
    }

    function dZ(ZZ, fZ, QZ, aZ) {
      const sZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
        GZ = new Uint8Array(aZ);
      return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, fZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, QZ, GZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, sZ), GZ
    }
    const EZ = `#version 300 es\nlayout(location = ${hZ.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      tZ = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      iZ = new WeakMap;

    function HZ(ZZ, fZ, QZ) {
      const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
        sZ = ZZ.getParameter(hZ.n.ACTIVE_TEXTURE);
      try {
        for (let sZ = 0; sZ < aZ; sZ++) {
          const aZ = ZZ.getActiveUniform(fZ, sZ);
          if ((null === aZ || void 0 === aZ ? void 0 : aZ.type) !== hZ.n.UNSIGNED_INT_SAMPLER_2D) continue;
          const GZ = ZZ.getUniformLocation(fZ, aZ.name),
            pZ = GZ ? ZZ.getUniform(fZ, GZ) : -1;
          if (pZ < 0) continue;
          ZZ.activeTexture(hZ.n.TEXTURE0 + pZ);
          const yZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D);
          if (yZ && hZ.M.get(yZ) === QZ) return yZ
        }
        return null
      } finally {
        ZZ.activeTexture(sZ)
      }
    }

    function PZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = new Uint32Array(4 * sZ),
        pZ = ZZ.getParameter(hZ.n.READ_FRAMEBUFFER_BINDING),
        yZ = ZZ.createFramebuffer();
      ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, yZ), ZZ.framebufferTexture2D(hZ.n.READ_FRAMEBUFFER, hZ.n.COLOR_ATTACHMENT0, hZ.n.TEXTURE_2D, fZ, 0);
      try {
        let fZ = 0;
        for (; fZ < sZ;) {
          const pZ = aZ + fZ,
            yZ = pZ % QZ,
            rZ = Math.min(sZ - fZ, QZ - yZ);
          ZZ.readPixels(yZ, Math.floor(pZ / QZ), rZ, 1, hZ.n.RGBA_INTEGER, hZ.n.UNSIGNED_INT, GZ.subarray(4 * fZ, 4 * (fZ + rZ))), fZ += rZ
        }
      } finally {
        ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, pZ), ZZ.deleteFramebuffer(yZ)
      }
      return GZ
    }

    function UZ(ZZ, fZ, QZ) {
      let aZ = 0,
        sZ = 0;
      for (let rZ = 0; rZ < fZ.bytes.length; rZ += hZ.p) {
        aZ++;
        const ZZ = Math.min(rZ + hZ.p, fZ.bytes.length);
        qZ(fZ.bytes.subarray(rZ, ZZ)) !== qZ(QZ.subarray(rZ, ZZ)) && sZ++
      }
      const GZ = `${ZZ} ${fZ.bytes.length} B cpu ${qZ(fZ.bytes).toString(16)} gpu ${qZ(QZ).toString(16)}, ${sZ}/${aZ} blocks differ${fZ.missed?`, ${fZ.missed} GPU-side writes uncopied`:""}`;
      if (0 === sZ) return GZ;
      const {
        count: pZ,
        offsets: yZ
      } = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const aZ = Math.min(ZZ.length, fZ.length);
        let sZ = Math.abs(ZZ.length - fZ.length);
        const GZ = [];
        for (let pZ = 0; pZ < aZ; pZ++) ZZ[pZ] !== fZ[pZ] && (sZ++, GZ.length < QZ && GZ.push(pZ));
        return {
          count: sZ,
          offsets: GZ
        }
      }(fZ.bytes, QZ);
      return bZ([`${GZ}: ${pZ} bytes differ`, ...yZ.map((ZZ => `  +${ZZ}: cpu ${zZ(fZ.bytes,ZZ)} | gpu ${zZ(QZ,ZZ)}`))].join("\n")), `${GZ}: ${pZ} bytes differ, first at ${yZ.join(", ")} (context in the saved file)`
    }

    function kZ(ZZ) {
      if (0 === ZZ.vertices.length) return void cZ(`decode probe (${ZZ.reason}): no terrain draw probed (${ZZ.draws.length} seen)`);
      const fZ = function(ZZ) {
          const fZ = new Map;
          for (const aZ of ZZ) {
            const ZZ = fZ.get(aZ.group);
            ZZ ? ZZ.push(aZ) : fZ.set(aZ.group, [aZ])
          }
          const QZ = {
            vertices: ZZ.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [aZ, sZ] of fZ) {
            const ZZ = new Map,
              fZ = sZ.map((fZ => {
                const QZ = KZ(fZ.record, fZ.slot),
                  aZ = [fZ.gpu[0] - QZ[0], fZ.gpu[1] - QZ[1], fZ.gpu[2] - QZ[2]],
                  sZ = aZ.map((ZZ => Math.round(64 * ZZ))).join(","),
                  GZ = ZZ.get(sZ);
                return GZ ? GZ.count++ : ZZ.set(sZ, {
                  count: 1,
                  offset: aZ
                }), QZ
              }));
            let GZ = [0, 0, 0],
              pZ = 0;
            for (const QZ of ZZ.values()) QZ.count > pZ && (pZ = QZ.count, GZ = QZ.offset);
            QZ.translations.set(aZ, GZ), sZ.forEach(((ZZ, aZ) => {
              var sZ;
              const pZ = [fZ[aZ][0] + GZ[0], fZ[aZ][1] + GZ[1], fZ[aZ][2] + GZ[2]];
              if (pZ.every(((fZ, QZ) => {
                  return aZ = ZZ.gpu[QZ], sZ = fZ, Math.abs(aZ - sZ) <= Math.max(.001, 1e-6 * Math.abs(sZ));
                  var aZ, sZ
                }))) return;
              QZ.mismatches++, QZ.byDirection[yZ(ZZ.record[2])]++, QZ.byDiagonal[rZ(ZZ.record[2])]++;
              const NZ = vZ(ZZ.record);
              QZ.byBand[NZ] = (null !== (sZ = QZ.byBand[NZ]) && void 0 !== sZ ? sZ : 0) + 1, QZ.first.length < uZ && QZ.first.push({
                ...ZZ,
                expected: pZ
              })
            }))
          }
          return QZ
        }(ZZ.vertices),
        QZ = fZ.byDirection.map(((ZZ, fZ) => ZZ ? `${pZ[fZ]} ${ZZ}` : "")).filter(Boolean).join(" "),
        aZ = Object.entries(fZ.byBand).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return `${fZ}: ${QZ}`
        })).join(" ");
      if (cZ(`decode probe (${ZZ.reason}): ${fZ.mismatches}/${fZ.vertices} vertices differ from the CPU decode over ${ZZ.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (fZ.mismatches ? ` by direction [${QZ}] diagonal [0: ${fZ.byDiagonal[0]} 1: ${fZ.byDiagonal[1]}] extent [${aZ}]` : "")), ZZ.fed.records > 0 || ZZ.fed.failed > 0) {
        cZ(`decode probe input: ${ZZ.fed.differing}/${ZZ.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ZZ.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ZZ.fed.failed ? `; the feed failed on ${ZZ.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const fZ of ZZ.fed.first) cZ(`  ${fZ}`)
      }
      for (const sZ of fZ.first) {
        const [ZZ, fZ, QZ] = sZ.record;
        cZ(`  mismatch part ${sZ.group} r0 ${ZZ.toString(16)} r1 ${fZ.toString(16)} r2 ${QZ.toString(16)} slot ${sZ.slot} (${pZ[yZ(QZ)]}): expected ${sZ.expected.map(DZ).join(",")} gpu ${sZ.gpu.map(DZ).join(",")}`)
      }
      bZ(`decode probe translations: ${[...fZ.translations].map((ZZ=>{let[fZ,QZ]=ZZ;return`${fZ}: ${QZ.map(DZ).join(",")}`})).join("; ")}`)
    }

    function VZ(ZZ) {
      return ZZ.toString(16)
    }

    function DZ(ZZ) {
      return Number.isInteger(ZZ) ? String(ZZ) : ZZ.toFixed(3)
    }

    function YZ(ZZ) {
      return null !== hZ.Q.pendingCheck ? Promise.resolve() : new Promise((fZ => {
        let QZ = !1;
        const aZ = {
          reason: ZZ,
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
        hZ.Q.pendingCheck = aZ;
        const sZ = () => {
            hZ.Q.pendingCheck = null;
            try {
              ! function(ZZ) {
                cZ(`draw ranges (${ZZ.reason}): ${ZZ.terrainDraws} terrain draws in the frame, the first ${ZZ.draws.length} here`);
                for (const fZ of ZZ.draws) {
                  const ZZ = fZ.PC.slice(0, 8).map((ZZ => {
                      let [fZ, QZ] = ZZ;
                      return `${fZ}+${QZ}`
                    })).join(" "),
                    QZ = fZ.PC.length > 8 ? ` (+${fZ.PC.length-8} ranges)` : "";
                  cZ(`  ${(0,hZ.cb)(fZ.program)} ${fZ.program.terrain} ${fZ.call} ${ZZ}${QZ} x${fZ.instances}${fZ.group>=0?` part ${fZ.group} chunk ${fZ.chunk}`:""} | ${fZ.attributes.join(" | ")}`)
                }
              }(aZ), kZ(aZ);
              aZ.draws.some((ZZ => "undefined" !== typeof WebGL2RenderingContext && ZZ.gl instanceof WebGL2RenderingContext)) || 0 === aZ.draws.length ? function(ZZ) {
                const fZ = [],
                  QZ = new Map;
                for (const aZ of ZZ)
                  if ("undefined" !== typeof WebGL2RenderingContext && aZ.gl instanceof WebGL2RenderingContext)
                    for (const ZZ of aZ.pages) QZ.set("buf" === ZZ.kind ? ZZ.buffer : ZZ.texture, {
                      page: ZZ,
                      gl: aZ.gl
                    });
                for (const [aZ, {
                    page: sZ,
                    gl: GZ
                  }] of QZ) {
                  const ZZ = hZ.eb.get(aZ);
                  if (!ZZ) {
                    fZ.push(`${sZ.kind}#${(0,hZ.T)(aZ)}: no CPU copy (${hZ.Q.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === sZ.kind) {
                    fZ.push(UZ(`buf#${ZZ.id}`, ZZ, dZ(GZ, sZ.buffer, 0, ZZ.bytes.length)));
                    continue
                  }
                  const QZ = PZ(GZ, sZ.texture, ZZ.width, 0, ZZ.width * ZZ.height),
                    pZ = 16 === ZZ.texelBytes ? new Uint8Array(QZ.buffer) : new Uint8Array(new Uint16Array(QZ).buffer);
                  fZ.push(UZ(`tex#${ZZ.id} (${16===ZZ.texelBytes?"records":"light"})`, ZZ, pZ))
                }
                for (const aZ of fZ) cZ(`page readback ${aZ}`)
              }(aZ.draws) : cZ("page readback: none on WebGL1 (no buffer readback)")
            } catch (ZZ) {
              cZ(`check failed: ${String(ZZ)}`)
            }
            fZ()
          },
          GZ = () => {
            if (aZ.draws.length > 0 && !QZ) return QZ = !0, void setTimeout(sZ, 0);
            QZ || requestAnimationFrame(GZ)
          };
        requestAnimationFrame(GZ), setTimeout((() => {
          QZ || (QZ = !0, sZ())
        }), 5e3)
      }))
    }
    var OZ = QZ(8090);
    let FZ = !1;
    const TZ = new WeakMap,
      RZ = new WeakMap,
      mZ = new WeakMap,
      lZ = {
        gl: 0,
        lost: 0
      };
    let xZ = {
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
      wZ = {
        buffer: 0,
        texture: 0
      },
      jZ = 0;

    function BZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ZZ instanceof ArrayBuffer) return new Uint8Array(ZZ, fZ, QZ || void 0);
      if (!ArrayBuffer.isView(ZZ)) return null;
      const aZ = "BYTES_PER_ELEMENT" in ZZ ? ZZ.BYTES_PER_ELEMENT : 1,
        sZ = ZZ.byteOffset + fZ * aZ,
        GZ = QZ ? QZ * aZ : ZZ.byteLength - fZ * aZ;
      return new Uint8Array(ZZ.buffer, sZ, Math.max(0, GZ))
    }

    function Zf(ZZ, fZ) {
      const QZ = function(ZZ) {
        switch (ZZ) {
          case hZ.n.ARRAY_BUFFER:
            return hZ.n.ARRAY_BUFFER_BINDING;
          case hZ.n.ELEMENT_ARRAY_BUFFER:
            return hZ.n.ELEMENT_ARRAY_BUFFER_BINDING;
          case hZ.n.COPY_READ_BUFFER:
            return hZ.n.COPY_READ_BUFFER_BINDING;
          case hZ.n.COPY_WRITE_BUFFER:
            return hZ.n.COPY_WRITE_BUFFER_BINDING;
          case hZ.n.UNIFORM_BUFFER:
            return hZ.n.UNIFORM_BUFFER_BINDING;
          case hZ.n.PIXEL_UNPACK_BUFFER:
            return hZ.n.PIXEL_UNPACK_BUFFER_BINDING;
          case hZ.n.TRANSFORM_FEEDBACK_BUFFER:
            return hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(fZ);
      return QZ ? ZZ.getParameter(QZ) : null
    }

    function ff(ZZ) {
      const fZ = hZ.eb.get(ZZ);
      fZ && (hZ.Q.shadowBytes -= fZ.bytes.length, hZ.eb.delete(ZZ))
    }

    function Qf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      ff(ZZ), hZ.Q.shadowBytes + fZ > hZ.K ? hZ.Q.uncopied++ : (hZ.Q.shadowBytes += fZ, hZ.eb.set(ZZ, {
        id: (0, hZ.T)(ZZ),
        bytes: new Uint8Array(fZ),
        width: QZ,
        height: aZ,
        texelBytes: sZ,
        missed: 0
      }))
    }

    function af(ZZ, fZ) {
      for (const QZ of ["deleteBuffer", "deleteTexture"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return QZ[0] && ff(QZ[0]), (0, OZ.e)(ZZ, this, QZ)
      }));
      (0, OZ.h)(ZZ, "shaderSource", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return QZ[0] && "string" === typeof QZ[1] && TZ.set(QZ[0], QZ[1]), (0, OZ.e)(ZZ, this, QZ)
      })), (0, OZ.h)(ZZ, "attachShader", (ZZ => function() {
        for (var fZ, QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
        const GZ = aZ[0],
          pZ = null !== (fZ = RZ.get(GZ)) && void 0 !== fZ ? fZ : [];
        return pZ.push(aZ[1]), RZ.set(GZ, pZ), (0, OZ.e)(ZZ, this, aZ)
      })), (0, OZ.h)(ZZ, "linkProgram", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        return hZ.Q.inProbe || function(ZZ, fZ) {
          var QZ, aZ, sZ;
          "undefined" !== typeof HTMLCanvasElement && ZZ.canvas instanceof HTMLCanvasElement && function(ZZ) {
            if (Nf.has(ZZ)) return;
            Nf.add(ZZ);
            for (const fZ of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ZZ.addEventListener(fZ, (ZZ => {
              lZ.lost < OZ.c && (lZ.lost++, cZ(`${fZ}${"statusMessage"in ZZ?`: ${String(ZZ.statusMessage)}`:""}`))
            }))
          }(ZZ.canvas);
          hZ.Q.context ??= ZZ;
          const GZ = null !== (QZ = RZ.get(fZ)) && void 0 !== QZ ? QZ : [];
          let pZ = "",
            yZ = "";
          for (const gZ of GZ) {
            var rZ;
            const ZZ = null !== (rZ = TZ.get(gZ)) && void 0 !== rZ ? rZ : "";
            /\bgl_Position\b/.test(ZZ) ? pZ = ZZ : yZ = ZZ
          }
          const NZ = {
            id: (0, hZ.T)(fZ),
            name: null !== (aZ = null === (sZ = hZ.D.exec(pZ)) || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== aZ ? aZ : null,
            gl: ZZ,
            vertex: pZ,
            fragment: yZ,
            terrain: Gf(pZ),
            checked: !1,
            firstDraw: !1
          };
          if (mZ.set(fZ, NZ), hZ.X.push([fZ, NZ]), null !== NZ.terrain) {
            const fZ = GZ.map((fZ => {
              var QZ;
              return null !== (QZ = ZZ.getShaderInfoLog(fZ)) && void 0 !== QZ ? QZ : ""
            })).filter((ZZ => "" !== ZZ.trim()));
            fZ.length > 0 && bZ(`program ${(0,hZ.cb)(NZ)} (${NZ.terrain}) shader logs:\n${AZ(fZ.join("\n"))}`)
          }
        }(this, QZ[0]), sZ
      })), (0, OZ.h)(ZZ, "bufferData", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        if (!hZ.Q.inProbe) {
          const ZZ = Zf(this, QZ[0]);
          if (ZZ) {
            var GZ, pZ, yZ;
            const fZ = "number" === typeof QZ[1] ? null : BZ(QZ[1], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
            var rZ;
            if (Qf(ZZ, "number" === typeof QZ[1] ? QZ[1] : null !== (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.length) && void 0 !== yZ ? yZ : 0), fZ) null === (rZ = hZ.eb.get(ZZ)) || void 0 === rZ || rZ.bytes.set(fZ)
          }
        }
        return sZ
      })), (0, OZ.h)(ZZ, "bufferSubData", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        if (!hZ.Q.inProbe) {
          var GZ, pZ;
          const ZZ = Zf(this, QZ[0]),
            fZ = ZZ ? hZ.eb.get(ZZ) : void 0,
            aZ = BZ(QZ[2], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
          if (fZ && aZ) {
            const ZZ = QZ[1];
            fZ.bytes.set(aZ.subarray(0, Math.max(0, fZ.bytes.length - ZZ)), ZZ), sf("buffer", fZ, ZZ, aZ.length)
          }
        }
        return sZ
      })), fZ && ((0, OZ.h)(ZZ, "copyBufferSubData", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        if (!hZ.Q.inProbe) {
          const [ZZ, fZ, aZ, sZ, GZ] = QZ, pZ = Zf(this, ZZ), yZ = Zf(this, fZ), rZ = pZ ? hZ.eb.get(pZ) : void 0, NZ = yZ ? hZ.eb.get(yZ) : void 0;
          NZ && (rZ ? NZ.bytes.set(rZ.bytes.slice(aZ, aZ + GZ), sZ) : NZ.missed++)
        }
        return sZ
      })), (0, OZ.h)(ZZ, "texStorage2D", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ),
          [, , GZ, pZ, yZ] = QZ;
        if (!hZ.Q.inProbe && (GZ === hZ.n.RGBA32UI || GZ === hZ.n.RGBA16UI)) {
          const ZZ = this.getParameter(hZ.n.TEXTURE_BINDING_2D),
            fZ = GZ === hZ.n.RGBA32UI ? 16 : 8;
          ZZ && (hZ.M.set(ZZ, fZ), Qf(ZZ, pZ * yZ * fZ, pZ, yZ, fZ))
        }
        return sZ
      })), (0, OZ.h)(ZZ, "texSubImage2D", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        return !hZ.Q.inProbe && QZ.length >= 9 && QZ[0] === hZ.n.TEXTURE_2D && 0 === QZ[1] && function(ZZ, fZ) {
          var QZ;
          const aZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D),
            sZ = aZ ? hZ.eb.get(aZ) : void 0;
          if (!sZ) return;
          const [, , GZ, pZ, yZ, rZ] = fZ;
          let NZ = BZ(fZ[8], null !== (QZ = fZ[9]) && void 0 !== QZ ? QZ : 0);
          if (null === NZ && "number" === typeof fZ[8]) {
            const QZ = Zf(ZZ, hZ.n.PIXEL_UNPACK_BUFFER),
              aZ = QZ ? hZ.eb.get(QZ) : void 0;
            NZ = aZ ? aZ.bytes.subarray(fZ[8]) : null
          }
          if (null === NZ) return void sZ.missed++;
          const gZ = ZZ.getParameter(hZ.n.UNPACK_ROW_LENGTH) || yZ,
            IZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_ROWS),
            CZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_PIXELS),
            KZ = sZ.texelBytes;
          for (let vZ = 0; vZ < rZ; vZ++) {
            const ZZ = ((IZ + vZ) * gZ + CZ) * KZ,
              fZ = ((pZ + vZ) * sZ.width + GZ) * KZ;
            sZ.bytes.set(NZ.subarray(ZZ, ZZ + yZ * KZ), fZ)
          }
          sf("texture", sZ, (pZ * sZ.width + GZ) * KZ, yZ * rZ * KZ)
        }(this, QZ), sZ
      })), (0, OZ.h)(ZZ, "copyTexSubImage2D", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = QZ[0] === hZ.n.TEXTURE_2D ? this.getParameter(hZ.n.TEXTURE_BINDING_2D) : null,
          GZ = sZ ? hZ.eb.get(sZ) : void 0;
        return GZ && GZ.missed++, (0, OZ.e)(ZZ, this, QZ)
      })));
      for (const QZ of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        const GZ = (0, OZ.e)(ZZ, this, aZ);
        return hZ.Q.inProbe || yf(this, QZ, aZ), GZ
      }));
      (0, OZ.h)(ZZ, "getExtension", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        const sZ = (0, OZ.e)(ZZ, this, QZ);
        return sZ && "object" === typeof sZ && function(ZZ, fZ, QZ) {
          const aZ = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(fZ in aZ) || QZ.bloxdRenderDebug) return;
          QZ.bloxdRenderDebug = !0;
          for (const sZ of aZ[fZ]) {
            const fZ = QZ[sZ];
            "function" === typeof fZ && (QZ[sZ] = function() {
              for (var aZ = arguments.length, GZ = new Array(aZ), pZ = 0; pZ < aZ; pZ++) GZ[pZ] = arguments[pZ];
              const yZ = (0, OZ.e)(fZ, QZ, GZ);
              return hZ.Q.inProbe || yf(ZZ, sZ, GZ), yZ
            })
          }
        }(this, QZ[0], sZ), sZ
      }))
    }

    function sf(ZZ, fZ, QZ, aZ) {
      wZ[ZZ] += aZ, jZ < 32 && fZ.bytes.length >= 1 << 20 && (jZ++, bZ(`upload ${ZZ} #${fZ.id} +${QZ} ${aZ} B`))
    }

    function Gf(ZZ) {
      if (!ZZ.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ZZ) || /in uvec3 _p2vs_location0\b/.test(ZZ) ? "inst" : "tex"
    }

    function pf(ZZ, fZ, QZ) {
      var aZ;
      if (QZ.checked) return;
      QZ.checked = !0;
      const sZ = ZZ.getProgramParameter(fZ, hZ.n.LINK_STATUS),
        GZ = (null !== (aZ = ZZ.getProgramInfoLog(fZ)) && void 0 !== aZ ? aZ : "").trim();
      var pZ;
      null === QZ.terrain && sZ || (cZ(`program ${(0,hZ.cb)(QZ)} ${null!==(pZ=QZ.terrain)&&void 0!==pZ?pZ:"other"} link ${sZ?"ok":"FAILED"}${GZ?`: ${AZ(GZ,300)}`:""}`), GZ && bZ(`program ${(0,hZ.cb)(QZ)} link log:\n${AZ(GZ)}`))
    }

    function yf(ZZ, fZ, QZ) {
      var aZ;
      const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
        GZ = sZ ? mZ.get(sZ) : void 0;
      if (!sZ || !GZ) return;
      const pZ = null !== (aZ = GZ.terrain) && void 0 !== aZ ? aZ : "other",
        {
          PC: yZ,
          instances: rZ
        } = function(ZZ, fZ) {
          switch (ZZ) {
            case "drawArrays":
              return {
                PC: [
                  [fZ[1], fZ[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                PC: [
                  [fZ[1], fZ[2]]
                ], instances: fZ[3]
              };
            case "drawElements":
              return {
                PC: [
                  [0, fZ[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                PC: [
                  [0, fZ[1]]
                ], instances: fZ[4]
              };
            case "multiDrawArraysWEBGL": {
              const ZZ = fZ[1],
                QZ = fZ[3],
                aZ = fZ[2],
                sZ = fZ[4],
                GZ = [];
              for (let pZ = 0; pZ < fZ[5]; pZ++) GZ.push([ZZ[aZ + pZ], QZ[sZ + pZ]]);
              return {
                PC: GZ,
                instances: 1
              }
            }
            default:
              return {
                PC: [], instances: 0
              }
          }
        }(fZ, QZ),
        NZ = "inst" === GZ.terrain ? rZ : yZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return ZZ + QZ
        }), 0) / 6;
      if (xZ[pZ].draws++, xZ[pZ].faces += NZ, null === GZ.terrain) return;
      if (hZ.Q.context = ZZ, !GZ.firstDraw) {
        GZ.firstDraw = !0, pf(ZZ, sZ, GZ), rf || (rf = !0, cZ(function(ZZ) {
          var fZ;
          const QZ = ZZ.getParameter(hZ.n.DEPTH_FUNC),
            aZ = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let sZ = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ZZ && ZZ.getParameter(hZ.n.DRAW_FRAMEBUFFER_BINDING)) {
            const fZ = ZZ;
            sZ = fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER, hZ.n.DEPTH_ATTACHMENT, hZ.n.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER,hZ.n.DEPTH_ATTACHMENT,hZ.n.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER,hZ.n.DEPTH_ATTACHMENT,hZ.n.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const GZ = ZZ.getParameter(hZ.n.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(fZ=aZ[QZ])&&void 0!==fZ?fZ:`0x${QZ.toString(16)}`} clear ${GZ}${516===QZ||518===QZ?" (reverse-Z)":""}, samples ${String(ZZ.getParameter(hZ.n.SAMPLES))}, ${sZ}`
        }(ZZ)));
        const QZ = ZZ.getError();
        QZ !== hZ.n.NO_ERROR && lZ.gl < OZ.c && (lZ.gl++, cZ(`GL error 0x${QZ.toString(16)} after program ${(0,hZ.cb)(GZ)}'s first terrain draw (${fZ})`))
      }
      const gZ = hZ.Q.pendingCheck;
      null !== gZ && (gZ.terrainDraws++, gZ.draws.length < OZ.d && WZ(ZZ, sZ, GZ, fZ, yZ, rZ))
    }
    let rf = !1;
    const Nf = new WeakSet;
    var gf = QZ(7422),
      If = QZ(8105);
    const Cf = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Kf = !1;
    const vf = new WeakSet,
      uf = new WeakMap,
      qf = new WeakMap,
      zf = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let hf = 0,
      of = !1,
      nf = null,
      Jf = {
        draws: 0,
        faces: 0
      };

    function bf(ZZ) {
      const fZ = globalThis[ZZ];
      return null === fZ || void 0 === fZ ? void 0 : fZ.prototype
    }

    function Af(ZZ) {
      return ZZ && "function" === typeof ZZ[Symbol.iterator] ? [...ZZ].sort().join(" ") : ""
    }

    function Wf(ZZ, fZ) {
      const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : {},
        aZ = null !== fZ && void 0 !== fZ ? fZ : Object.keys(Object.getPrototypeOf(QZ)).concat(Object.keys(QZ));
      return [...new Set(aZ)].filter((ZZ => "number" === typeof QZ[ZZ])).map((ZZ => `${ZZ} ${String(QZ[ZZ])}`)).join(", ")
    }

    function Sf(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = fZ.vertex) && void 0 !== QZ ? QZ : {};
      if (aZ.module && vf.has(aZ.module)) {
        var sZ;
        const QZ = String(null !== (sZ = aZ.entryPoint) && void 0 !== sZ ? sZ : "");
        if (QZ.startsWith("vs_packed") && uf.set(ZZ, QZ), !of) {
          var GZ, pZ, yZ, rZ, NZ;
          of = !0;
          const ZZ = null !== (GZ = fZ.depthStencil) && void 0 !== GZ ? GZ : {},
            aZ = null !== (pZ = fZ.multisample) && void 0 !== pZ ? pZ : {},
            sZ = String(null !== (yZ = ZZ.depthCompare) && void 0 !== yZ ? yZ : "");
          cZ(`WebGPU terrain pipeline ${QZ}: depth ${String(null!==(rZ=ZZ.format)&&void 0!==rZ?rZ:"none")} ${sZ}${sZ.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(NZ=aZ.count)&&void 0!==NZ?NZ:1)}`)
        }
      }
    }

    function Lf(ZZ) {
      (0, OZ.h)(ZZ, "setPipeline", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return qf.set(this, QZ[0]), (0, OZ.e)(ZZ, this, QZ)
      }));
      for (const fZ of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, OZ.h)(ZZ, fZ, (ZZ => function() {
        const QZ = qf.get(this),
          aZ = QZ ? uf.get(QZ) : void 0;
        for (var sZ = arguments.length, GZ = new Array(sZ), pZ = 0; pZ < sZ; pZ++) GZ[pZ] = arguments[pZ];
        return void 0 !== aZ && ef(fZ, aZ, GZ), (0, OZ.e)(ZZ, this, GZ)
      }))
    }

    function ef(ZZ, fZ, QZ) {
      var aZ;
      (Jf.draws++, "draw" === ZZ || "drawIndexed" === ZZ) && (Jf.faces += QZ[0] * (null !== (aZ = QZ[1]) && void 0 !== aZ ? aZ : 1) / 6);
      if (null !== nf && nf.length < OZ.d) {
        const aZ = ("draw" === ZZ ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ZZ ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((fZ, aZ) => {
          const sZ = ZZ.endsWith("Indirect") ? QZ[1] : QZ[aZ];
          return `${fZ} ${String(null!==sZ&&void 0!==sZ?sZ:"instances"===fZ?1:0)}`
        }));
        nf.push(`  ${fZ} ${ZZ} ${aZ.join(" ")}`)
      }
    }

    function Mf() {
      if (Kf || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Kf = !0, (0, OZ.h)(bf("GPU"), "requestAdapter", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return (0, OZ.e)(ZZ, this, QZ).then((ZZ => {
          var fZ;
          ZZ ? function(ZZ) {
            var fZ;
            const QZ = null !== (fZ = ZZ.info) && void 0 !== fZ ? fZ : {};
            cZ(`WebGPU adapter ${["vendor","architecture","device","description"].map((ZZ=>{var fZ;return`${ZZ} "${String(null!==(fZ=QZ[ZZ])&&void 0!==fZ?fZ:"")}"`})).join(" ")}${ZZ.isFallbackAdapter?" (fallback)":""}`), cZ(`WebGPU adapter features ${Af(ZZ.features)}`), cZ(`WebGPU adapter limits ${Wf(ZZ.limits,Cf)}`), bZ(`WebGPU adapter all limits ${Wf(ZZ.limits,null)}`)
          }(ZZ) : cZ(`WebGPU requestAdapter(${JSON.stringify(null!==(fZ=QZ[0])&&void 0!==fZ?fZ:{})}) gave none`);
          return ZZ
        }))
      })), (0, OZ.h)(bf("GPUAdapter"), "requestDevice", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return (0, OZ.e)(ZZ, this, QZ).then((ZZ => (function(ZZ) {
          cZ(`WebGPU device features ${Af(ZZ.features)}`), cZ(`WebGPU device limits ${Wf(ZZ.limits,Cf)}`), ZZ.addEventListener("uncapturederror", (ZZ => {
            if (zf.uncaptured < OZ.c) {
              var fZ, QZ, aZ;
              zf.uncaptured++;
              const sZ = ZZ.error;
              cZ(`WebGPU uncaptured ${null!==(fZ=null===sZ||void 0===sZ||null===(QZ=sZ.constructor)||void 0===QZ?void 0:QZ.name)&&void 0!==fZ?fZ:"error"}: ${AZ(String(null!==(aZ=null===sZ||void 0===sZ?void 0:sZ.message)&&void 0!==aZ?aZ:""),600)}`)
            }
          }));
          const fZ = ZZ.lost;
          null === fZ || void 0 === fZ || fZ.then((ZZ => {
            var fZ;
            cZ(`WebGPU device lost (${String(ZZ.reason)}): ${AZ(String(null!==(fZ=ZZ.message)&&void 0!==fZ?fZ:""),600)}`)
          }))
        }(ZZ), ZZ)), (ZZ => {
          throw cZ(`WebGPU requestDevice failed: ${String(ZZ)}`), ZZ
        }))
      }));
      const ZZ = bf("GPUDevice");
      (0, OZ.h)(ZZ, "createShaderModule", (ZZ => function() {
        for (var fZ, QZ, aZ = arguments.length, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
        const pZ = (0, OZ.e)(ZZ, this, sZ);
        return function(ZZ, fZ) {
          const QZ = fZ.includes("decodeQuad");
          QZ && vf.add(ZZ);
          const aZ = ZZ.getCompilationInfo;
          null === aZ || void 0 === aZ || aZ.call(ZZ).then((ZZ => {
            if (0 === ZZ.messages.length && !QZ) return;
            const fZ = {};
            for (const QZ of ZZ.messages) {
              var aZ;
              fZ[String(QZ.type)] = (null !== (aZ = fZ[String(QZ.type)]) && void 0 !== aZ ? aZ : 0) + 1
            }
            const sZ = ZZ.messages.map((ZZ => `${String(ZZ.type)} ${String(ZZ.lineNum)}:${String(ZZ.linePos)} ${String(ZZ.message)}`)).join("\n");
            zf.compile < OZ.c && (zf.compile++, cZ(`WebGPU ${QZ?"terrain ":""}shader module compiled: ${JSON.stringify(fZ)}${sZ?` first: ${AZ(sZ.split("\n")[0],300)}`:""}`)), sZ && bZ(`WebGPU shader module messages:\n${AZ(sZ)}`)
          }))
        }(pZ, String(null !== (fZ = (null !== (QZ = sZ[0]) && void 0 !== QZ ? QZ : {}).code) && void 0 !== fZ ? fZ : "")), pZ
      })), (0, OZ.h)(ZZ, "createRenderPipeline", (ZZ => function() {
        for (var fZ, QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
        const GZ = (0, OZ.e)(ZZ, this, aZ);
        return Sf(GZ, null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {}), GZ
      })), (0, OZ.h)(ZZ, "createRenderPipelineAsync", (ZZ => function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return (0, OZ.e)(ZZ, this, QZ).then((ZZ => {
          var fZ;
          return Sf(ZZ, null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}), ZZ
        }), (ZZ => {
          var fZ;
          throw function(ZZ, fZ) {
            var QZ, aZ, sZ;
            if (zf.rejected >= OZ.c) return;
            zf.rejected++;
            const {
              reason: GZ,
              message: pZ
            } = null !== fZ && void 0 !== fZ ? fZ : {}, yZ = String(null !== (QZ = (null !== (aZ = ZZ.vertex) && void 0 !== aZ ? aZ : {}).entryPoint) && void 0 !== QZ ? QZ : "");
            cZ(`WebGPU pipeline "${String(null!==(sZ=ZZ.label)&&void 0!==sZ?sZ:"")}" ${yZ} rejected (${String(null!==GZ&&void 0!==GZ?GZ:"no reason")}): ${AZ(String(null!==pZ&&void 0!==pZ?pZ:fZ),600)}`)
          }(null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}, ZZ), ZZ
        }))
      })), (0, OZ.h)(bf("GPUCanvasContext"), "configure", (ZZ => function() {
        for (var fZ, QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
        const GZ = null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {};
        var pZ, yZ;
        hf++ < 3 && cZ(`WebGPU canvas ${String(GZ.format)} ${String(null!==(pZ=GZ.colorSpace)&&void 0!==pZ?pZ:"srgb")} alpha ${String(null!==(yZ=GZ.alphaMode)&&void 0!==yZ?yZ:"opaque")}`);
        return (0, OZ.e)(ZZ, this, aZ)
      })), Lf(bf("GPURenderPassEncoder")), Lf(bf("GPURenderBundleEncoder"))
    }
    const Xf = 1e4,
      df = 6e4,
      Ef = 5e3,
      tf = 3e3,
      Hf = 100;
    let Pf = null,
      Uf = !1,
      kf = {
        ...gf.b
      },
      Vf = !1,
      Df = null,
      Yf = 0,
      Of = () => {};
    const Ff = new Promise((ZZ => {
      Of = ZZ
    }));

    function Tf() {
      var ZZ;
      Uf || (Uf = !0, kf = Object.assign(window.bloxdRenderDebug ??= {
        ...gf.b
      }, {
        faceCull: "0" === (0, GZ.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ZZ = (0, GZ.k)("adrenoProbe")) && void 0 !== ZZ ? ZZ : ""
      }), cZ("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), FZ || "undefined" === typeof window || (FZ = !0, "undefined" !== typeof WebGL2RenderingContext && af(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && af(WebGLRenderingContext.prototype, !1)), Mf(), (0, GZ.d)("renderProbe", (() => {
        jf("console")
      })), xf(), setInterval(ZQ, Ef))
    }

    function Rf(ZZ) {
      var fZ, QZ;
      Tf(), Pf = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend) && void 0 !== fZ ? fZ : null;
      const aZ = `, renderer param ${null!==(QZ=(0,GZ.k)("renderer"))&&void 0!==QZ?QZ:"none"}, faceCull ${"0"===kf.faceCull?"off (whole parts)":"on"}, adrenoProbe ${kf.adrenoProbe||"none"}`;
      cZ(`${(0,If.c)(ZZ)}${null===ZZ?"":aZ}`)
    }

    function mf() {
      const ZZ = performance.now(),
        fZ = lf(Ff, Xf, df).then((fZ => jf(`${Math.round((performance.now()-ZZ)/1e3)} s after playable${fZ?"":", no terrain drawn yet"}`)));
      (0, sZ.e)(cZ, (async () => {
        await fZ, await Df
      }))
    }
    async function lf(ZZ, fZ, QZ) {
      const sZ = (0, aZ.d)(QZ).then((() => !1));
      return await (0, aZ.d)(fZ), Promise.race([ZZ.then((() => !0)), sZ])
    }

    function xf() {
      requestAnimationFrame((() => {
        Yf++, xf()
      }))
    }

    function wf() {
      var ZZ, fZ, QZ;
      if (Vf) return;
      (Vf = !0, cZ(`renderer caps ${null!==(ZZ=kf.caps)&&void 0!==ZZ?ZZ:"(not noted)"}; terrain fetch ${null!==(fZ=kf.fetch)&&void 0!==fZ?fZ:"(not noted)"}`), kf.adrenoProbe) && cZ(`adrenoProbe ${kf.adrenoProbe} asked; in force (storage fetch only): ${null!==(QZ=kf.probe)&&void 0!==QZ?QZ:"(not noted)"}`);
      const aZ = hZ.Q.context;
      if (aZ) {
        for (const ZZ of function(ZZ) {
            var fZ;
            const QZ = [],
              aZ = ZZ.getExtension("WEBGL_debug_renderer_info"),
              sZ = aZ ? ZZ.getParameter(aZ.UNMASKED_VENDOR_WEBGL) : "(masked)",
              GZ = aZ ? ZZ.getParameter(aZ.UNMASKED_RENDERER_WEBGL) : "(masked)";
            QZ.push(`GL ${String(ZZ.getParameter(ZZ.VERSION))} | ${String(ZZ.getParameter(ZZ.SHADING_LANGUAGE_VERSION))} | ${String(ZZ.getParameter(ZZ.VENDOR))} / ${String(ZZ.getParameter(ZZ.RENDERER))}`), QZ.push(`GL unmasked ${sZ} / ${GZ}`);
            const pZ = [
              ["MAX_TEXTURE_SIZE", ZZ.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ZZ.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ZZ.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ZZ.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ZZ.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ZZ.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ZZ.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ZZ && pZ.push(["MAX_UNIFORM_BLOCK_SIZE", ZZ.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ZZ.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ZZ.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ZZ.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), QZ.push(`GL limits ${pZ.map((fZ=>{let[QZ,aZ]=fZ;return`${QZ} ${String(ZZ.getParameter(aZ))}`})).join(", ")}`);
            const yZ = (fZ, QZ) => {
              const aZ = ZZ.getShaderPrecisionFormat(fZ, ZZ.HIGH_FLOAT),
                sZ = ZZ.getShaderPrecisionFormat(fZ, ZZ.HIGH_INT);
              return `${QZ} highp float ${aZ?`${aZ.rangeMin}/${aZ.rangeMax}/${aZ.precision}`:"?"} int ${sZ?`${sZ.rangeMin}/${sZ.rangeMax}/${sZ.precision}`:"?"}`
            };
            QZ.push(`GL precision ${yZ(ZZ.VERTEX_SHADER,"VS")}, ${yZ(ZZ.FRAGMENT_SHADER,"FS")}`);
            const rZ = ZZ.getContextAttributes();
            return QZ.push(`GL context ${JSON.stringify(rZ)} drawingBuffer ${ZZ.drawingBufferWidth}x${ZZ.drawingBufferHeight}${"drawingBufferFormat"in ZZ?` format 0x${Number(ZZ.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ZZ?` ${String(ZZ.drawingBufferColorSpace)}`:""}`), QZ.push(`GL extensions ${(null!==(fZ=ZZ.getSupportedExtensions())&&void 0!==fZ?fZ:[]).join(" ")}`), QZ
          }(aZ)) cZ(ZZ);
        ! function() {
          if (!hZ.Q.context) return;
          let ZZ = 0,
            fZ = 0;
          for (const [QZ, aZ] of hZ.X) !aZ.gl.isContextLost() && aZ.gl.isProgram(QZ) && (fZ++, pf(aZ.gl, QZ, aZ), null !== aZ.terrain && ZZ++);
          cZ(`programs: ${fZ} live of ${hZ.X.length} linked, ${ZZ} packed terrain; CPU page copies ${Math.round(hZ.Q.shadowBytes/1048576)} MiB (${hZ.Q.uncopied} over budget)`)
        }()
      }
    }

    function jf(ZZ) {
      return Df ??= async function(ZZ) {
        wf(), "webgpu" === Pf ? (Bf(), "1" === kf.slotCheck && cZ("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), kf.slotCheck = "1", await
          function(ZZ) {
            if (null !== nf) return Promise.resolve();
            const fZ = [];
            return nf = fZ, new Promise((QZ => {
              setTimeout((() => {
                nf = null, cZ(`WebGPU draw ranges (${ZZ}): ${fZ.length} terrain draws recorded in a second (first ${OZ.d}; bundles replay without new ones)`);
                for (const ZZ of fZ) cZ(ZZ);
                QZ()
              }), 1e3)
            }))
          }(ZZ), await async function() {
            if (await (0, gf.g)(kf, "slotCheck", ["1"], tf, Hf), "1" === kf.slotCheck) return void cZ(`slot check: no answer in ${tf} ms (only the storage fetch has one; a later answer logs on its own)`);
            Bf()
          }()) : await YZ(ZZ);
        cZ(`check (${ZZ}) done: bloxdDebug.save() downloads it all`)
      }(ZZ).catch((fZ => {
        cZ(`check (${ZZ}) failed: ${String(fZ)}`)
      })).finally((() => {
        Df = null
      })), Df
    }

    function Bf() {
      void 0 !== kf.slotCheck && "1" !== kf.slotCheck && (cZ(kf.slotCheck), delete kf.slotCheck)
    }

    function ZQ() {
      const ZZ = ZZ => Yf ? (ZZ / Yf).toFixed(1) : "0",
        fZ = function() {
          const ZZ = Jf;
          return Jf = {
            draws: 0,
            faces: 0
          }, ZZ
        }(),
        QZ = function() {
          const ZZ = xZ;
          return xZ = {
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
          }, ZZ
        }(),
        aZ = function() {
          const ZZ = wZ;
          return wZ = {
            buffer: 0,
            texture: 0
          }, ZZ
        }();
      Bf(), ("webgpu" === Pf ? fZ.draws : QZ.inst.draws + QZ.tex.draws) > 0 && Of();
      const sZ = "webgpu" === Pf ? [`terrain ${ZZ(fZ.draws)} draws ${ZZ(fZ.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ZZ => QZ[ZZ].draws > 0)).map((fZ => `${fZ} ${ZZ(QZ[fZ].draws)} draws ${ZZ(QZ[fZ].faces)} faces a frame`));
      cZ(`${Yf} frames: ${sZ.join(", ")||"no draws"}; uploaded ${Math.round(aZ.buffer/1024)} KiB to buffers, ${Math.round(aZ.texture/1024)} KiB to data textures`), Yf = 0
    }
  },
  8082: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => sZ,
      B: () => KZ,
      D: () => qZ,
      G: () => pZ,
      K: () => vZ,
      M: () => nZ,
      Q: () => JZ,
      T: () => AZ,
      X: () => hZ,
      _: () => GZ,
      cb: () => zZ,
      e: () => rZ,
      eb: () => oZ,
      g: () => NZ,
      k: () => gZ,
      n: () => aZ,
      p: () => uZ,
      q: () => yZ,
      t: () => IZ,
      w: () => CZ
    });
    const aZ = {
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
      sZ = "_vs2fs_location0";

    function GZ(ZZ) {
      return ZZ.replace(`\nvec3 ${sZ} = vec3(0);\n`, `\nout vec3 ${sZ};\n`)
    }
    const pZ = 0,
      yZ = 4,
      rZ = 6,
      NZ = [0, 1, 2, 0, 2, 3],
      gZ = 2048,
      IZ = 4,
      CZ = 256,
      KZ = 64,
      vZ = 268435456,
      uZ = 65536,
      qZ = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zZ(ZZ) {
      return null === ZZ.name ? `#${ZZ.id}` : `#${ZZ.id} ${ZZ.name}`
    }
    const hZ = [],
      oZ = new WeakMap,
      nZ = new WeakMap,
      JZ = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let cZ = 1;
    const bZ = new WeakMap;

    function AZ(ZZ) {
      if (null === ZZ) return 0;
      let fZ = bZ.get(ZZ);
      return void 0 === fZ && (fZ = cZ++, bZ.set(ZZ, fZ)), fZ
    }
  },
  8090: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      d: () => GZ,
      e: () => pZ,
      h: () => yZ
    });
    var aZ = QZ(8099);
    const sZ = 20,
      GZ = 24,
      pZ = Reflect.apply;

    function yZ(ZZ, fZ, QZ) {
      if (!ZZ) return;
      const sZ = ZZ[fZ];
      if ("function" === typeof sZ) {
        const GZ = QZ(sZ);
        ZZ[fZ] = GZ, (0, aZ.l)(GZ, sZ)
      }
    }
  },
  8105: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(6322);

    function sZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, aZ.c)();
      if (null === ZZ) return "backend: none picked (no renderer build)";
      const sZ = ZZ.adapter ? `${ZZ.adapter.vendor}/${ZZ.adapter.architecture}` : "none",
        GZ = null !== (fZ = ZZ.featureLevel) && void 0 !== fZ ? fZ : ZZ.adapter ? "core" : "none",
        pZ = null === QZ ? "" : `, android_compat_webgpu_v1 ${QZ}`;
      return `backend ${ZZ.backend}: reason ${ZZ.reason}, source ${ZZ.source}, adapter ${sZ}, featureLevel ${GZ}${pZ}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);