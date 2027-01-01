export const id = 67;
export const ids = [67];
export const modules = {
  8440: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(29),
      wC = zC(37),
      cC = zC(1694),
      gC = zC(2370);
    const yC = 3e4,
      kC = 1e3;

    function GC(CC, FC, zC) {
      let IC = 0;
      const wC = setInterval((() => {
        FC() && (IC += kC, IC >= CC && (clearInterval(wC), zC()))
      }), kC)
    }

    function vC() {
      return "visible" === document.visibilityState && "inGame" === IC.b.get("gameState") && (0, cC.y)()
    }

    function pC(CC, FC) {
      (0, gC.r)() || GC(yC, vC, (() => {
        FC().then((() => {
          CC(`saved for the player after ${yC/1e3} s of play`), (0, gC.z)(), wC.k.sp("chat", {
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
  8432: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      installRenderDebug: () => Pz,
      renderDebugPlayable: () => Vz,
      startRenderDebug: () => Wz,
      waitForDraw: () => az
    });
    var IC = zC(2418),
      wC = zC(8440),
      cC = zC(2370);
    const gC = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function yC(CC) {
      return 7 & CC
    }

    function kC(CC) {
      return CC >>> 11 & 1
    }

    function GC(CC) {
      return [1 + (CC >>> 18 & 63), 1 + (CC >>> 24 & 63)]
    }

    function vC(CC, FC, zC) {
      return FC + (1 === (22 >>> CC & 1) ? 4 - zC : zC) & 3
    }

    function pC(CC, FC, zC) {
      if (CC >>> 21 & 1) return 0;
      const IC = FC >>> 1 !== 1;
      return (IC ? zC >= 2 : 2 === FC) ? -(CC >>> 12 & 15) / 16 : IC ? (CC >>> 24 & 15) / 16 : 0
    }
    const nC = 9 / 16,
      MC = 7 / 16,
      NC = 9 / 16;

    function iC(CC, FC, zC, IC) {
      if (0 === (CC >>> 21 & 1)) return;
      const wC = CC >>> 25 & 15;
      if (0 !== wC) {
        const cC = 3 === (CC >>> 22 & 3),
          gC = cC ? (3 + 2 * (3 & wC)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & wC],
          yC = cC ? (5 + 2 * (wC >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][wC >>> 2],
          kC = (CC >>> 22 & 1 ? FC >>> 1 === 2 : 1 === (CC >>> 24 & 1)) ? 0 : 2;
        IC[kC] = zC[kC] + (IC[kC] > zC[kC] ? yC : gC)
      }
      if (CC >>> 22 & 1) IC[FC >>> 1] += 0 === (1 & FC) ? nC : -nC;
      else if (CC >>> 23 & 1) {
        const FC = CC >>> 24 & 1 ? 2 : 0;
        IC[FC] = zC[FC] + (IC[FC] > zC[FC] ? NC : MC)
      }
    }

    function tC(CC, FC) {
      const [zC, , IC] = CC, wC = yC(IC), cC = vC(wC, kC(IC), FC), gC = wC >>> 1, [nC, MC] = GC(zC), NC = 1 === cC || 2 === cC ? nC : 0, tC = cC >= 2 ? MC : 0, JC = [63 & zC, zC >>> 6 & 63, zC >>> 12 & 63], fC = [...JC];
      return fC[2 === gC ? 0 : 2] += NC, fC[1 === gC ? 0 : 1] += tC, fC[1] += pC(IC, wC, cC), iC(IC, wC, JC, fC), fC
    }

    function JC(CC) {
      const FC = Math.max(...GC(CC[0]));
      return 1 === FC ? "1" : FC <= 4 ? "2-4" : FC <= 16 ? "5-16" : "17-64"
    }
    const fC = 16;

    function UC(CC) {
      const FC = new Map;
      for (const IC of CC) {
        const CC = FC.get(IC.group);
        CC ? CC.push(IC) : FC.set(IC.group, [IC])
      }
      const zC = {
        vertices: CC.length,
        mismatches: 0,
        byDirection: new Array(8).fill(0),
        byDiagonal: [0, 0],
        byBand: {},
        translations: new Map,
        first: []
      };
      for (const [IC, wC] of FC) {
        const CC = new Map,
          FC = wC.map((FC => {
            const zC = tC(FC.record, FC.slot),
              IC = [FC.gpu[0] - zC[0], FC.gpu[1] - zC[1], FC.gpu[2] - zC[2]],
              wC = IC.map((CC => Math.round(64 * CC))).join(","),
              cC = CC.get(wC);
            return cC ? cC.count++ : CC.set(wC, {
              count: 1,
              offset: IC
            }), zC
          }));
        let cC = [0, 0, 0],
          gC = 0;
        for (const zC of CC.values()) zC.count > gC && (gC = zC.count, cC = zC.offset);
        zC.translations.set(IC, cC), wC.forEach(((CC, IC) => {
          var wC;
          const gC = [FC[IC][0] + cC[0], FC[IC][1] + cC[1], FC[IC][2] + cC[2]];
          if (gC.every(((FC, zC) => {
              return IC = CC.gpu[zC], wC = FC, Math.abs(IC - wC) <= Math.max(.001, 1e-6 * Math.abs(wC));
              var IC, wC
            }))) return;
          zC.mismatches++, zC.byDirection[yC(CC.record[2])]++, zC.byDiagonal[kC(CC.record[2])]++;
          const GC = JC(CC.record);
          zC.byBand[GC] = (null !== (wC = zC.byBand[GC]) && void 0 !== wC ? wC : 0) + 1, zC.first.length < fC && zC.first.push({
            ...CC,
            expected: gC
          })
        }))
      }
      return zC
    }

    function SC(CC) {
      let FC = 2166136261;
      for (let zC = 0; zC < CC.length; zC++) FC = Math.imul(FC ^ CC[zC], 16777619);
      return FC >>> 0
    }

    function PC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
      const IC = Math.min(CC.length, FC.length);
      let wC = Math.abs(CC.length - FC.length);
      const cC = [];
      for (let gC = 0; gC < IC; gC++) CC[gC] !== FC[gC] && (wC++, cC.length < zC && cC.push(gC));
      return {
        count: wC,
        offsets: cC
      }
    }

    function WC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const IC = Math.max(0, FC - zC),
        wC = Math.min(CC.length, FC + zC),
        cC = [];
      for (let gC = IC; gC < wC; gC++) {
        const zC = CC[gC].toString(16).padStart(2, "0");
        cC.push(gC === FC ? `[${zC}]` : zC)
      }
      return cC.join(" ")
    }
    var VC = zC(8446);
    class aC {
      constructor(CC, FC) {
        this.print = CC, this.now = FC, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Kp = [], this.dropped = 0
      }
      line(CC) {
        const FC = this.now();
        if (FC - this.second >= 1e3 && (this.second = FC, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(CC);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${CC} (the last line here: the rest go to bloxdDebug.save())` : CC)
      }
      keep(CC) {
        this.sections++, this.store(CC)
      }
      store(CC) {
        this.Kp.push(`${new Date(Date.now()).toISOString()} ${CC}`), this.Kp.length > 2e4 && (this.Kp.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Kp].join("\n")
      }
    }
    let HC = null;

    function RC() {
      if (null === HC) {
        const CC = new aC((CC => {
          (0, cC.l)("render", CC)
        }), (() => performance.now()));
        (0, cC.j)("render", (() => CC.dump())), HC = CC
      }
      return HC
    }

    function OC(CC) {
      RC().line(CC)
    }

    function bC(CC) {
      RC().keep(CC)
    }

    function xC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return CC.length <= FC ? CC : `${CC.slice(0,FC)}... (${CC.length-FC} more characters)`
    }

    function ZC(CC) {
      const FC = [],
        zC = new Map,
        IC = Math.min(16, CC.getParameter(VC.j.MAX_VERTEX_ATTRIBS));
      for (let wC = 0; wC < IC; wC++) {
        if (!CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
        const IC = CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
          cC = CC.getVertexAttribOffset(wC, VC.j.VERTEX_ATTRIB_ARRAY_POINTER),
          gC = CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_STRIDE),
          yC = CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_SIZE),
          kC = CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_TYPE),
          GC = "VERTEX_ATTRIB_ARRAY_INTEGER" in CC && CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_INTEGER),
          vC = "VERTEX_ATTRIB_ARRAY_DIVISOR" in CC ? CC.getVertexAttrib(wC, VC.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
        zC.set(wC, {
          buffer: IC,
          offset: cC,
          stride: gC
        }), FC.push(`@${wC} buf#${(0,VC.R)(IC)} +${cC} stride ${gC} ${yC}x0x${kC.toString(16)}${GC?" int":""} div ${vC}`)
      }
      return {
        lines: FC,
        byLocation: zC
      }
    }

    function EC(CC, FC, zC) {
      const IC = FC.get(VC.d),
        wC = CC.getVertexAttrib(VC.d, VC.j.CURRENT_VERTEX_ATTRIB),
        cC = IC ? `+${IC.offset}` : wC ? Array.from(wC).slice(0, 3).join(",") : "?";
      let gC = zC.groups.get(cC);
      return void 0 === gC && (gC = zC.groups.size, zC.groups.set(cC, gC)), {
        group: gC,
        chunk: cC
      }
    }

    function QC(CC, FC, zC, IC, wC, cC) {
      const gC = VC.O.pendingCheck;
      if (null === gC) return;
      const yC = "undefined" !== typeof WebGL2RenderingContext && CC instanceof WebGL2RenderingContext,
        kC = {
          gl: CC,
          program: zC,
          call: IC,
          Tn: wC,
          instances: cC,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (gC.draws.push(kC), yC) try {
        const IC = ZC(CC);
        if (kC.attributes = IC.lines, "inst" === zC.terrain) {
          const {
            group: wC,
            chunk: yC
          } = EC(CC, IC.byLocation, gC);
          kC.group = wC, kC.chunk = yC;
          for (const CC of [VC.G, VC.r]) {
            var GC;
            const FC = null === (GC = IC.byLocation.get(CC)) || void 0 === GC ? void 0 : GC.buffer;
            FC && kC.pages.push({
              kind: "buf",
              buffer: FC
            })
          }
          sC(CC, FC, zC, IC.byLocation, cC, wC, gC)
        } else {
          const IC = jC(CC, FC, 16),
            cC = jC(CC, FC, 8);
          for (const CC of [IC, cC]) CC && kC.pages.push({
            kind: "tex",
            texture: CC
          });
          IC && YC(CC, FC, zC, IC, wC, gC)
        }
      } catch (vC) {
        OC(`decode probe failed on program ${(0,VC._)(zC)}: ${String(vC)}`)
      }
    }

    function DC(CC, FC, zC) {
      if (void 0 !== zC.probe) return zC.probe && dC(CC, FC, zC.probe), zC.probe;
      zC.probe = null, VC.O.inProbe = !0;
      try {
        zC.probe = uC(CC, zC)
      } finally {
        VC.O.inProbe = !1
      }
      return zC.probe && dC(CC, FC, zC.probe), zC.probe
    }

    function uC(CC, FC) {
      return qC(CC, (0, VC.X)(FC.vertex), FC.fragment, VC.z, `program ${(0,VC._)(FC)}'s twin`)
    }

    function qC(CC, FC, zC, IC, wC) {
      const cC = [CC.createShader(VC.j.VERTEX_SHADER), CC.createShader(VC.j.FRAGMENT_SHADER)],
        gC = CC.createProgram();
      if (!gC || !cC[0] || !cC[1]) return null;
      CC.shaderSource(cC[0], FC), CC.shaderSource(cC[1], zC);
      for (const kC of cC) CC.compileShader(kC), CC.attachShader(gC, kC);
      CC.transformFeedbackVaryings(gC, [IC], VC.j.INTERLEAVED_ATTRIBS), CC.linkProgram(gC);
      for (const kC of cC) CC.deleteShader(kC);
      var yC;
      return CC.getProgramParameter(gC, VC.j.LINK_STATUS) ? gC : (OC(`decode probe: ${wC} failed to link: ${xC(null!==(yC=CC.getProgramInfoLog(gC))&&void 0!==yC?yC:"",300)}`), CC.deleteProgram(gC), null)
    }

    function dC(CC, FC, zC) {
      const IC = CC.getProgramParameter(FC, VC.j.ACTIVE_UNIFORM_BLOCKS);
      for (let yC = 0; yC < IC; yC++) {
        const IC = CC.getActiveUniformBlockName(FC, yC),
          wC = null === IC ? VC.j.INVALID_INDEX : CC.getUniformBlockIndex(zC, IC);
        wC !== VC.j.INVALID_INDEX && CC.uniformBlockBinding(zC, wC, CC.getActiveUniformBlockParameter(FC, yC, VC.j.UNIFORM_BLOCK_BINDING))
      }
      const wC = CC.getParameter(VC.j.CURRENT_PROGRAM);
      CC.useProgram(zC);
      const cC = CC.getProgramParameter(FC, VC.j.ACTIVE_UNIFORMS),
        gC = CC.getActiveUniforms(FC, [...Array(cC).keys()], VC.j.UNIFORM_BLOCK_INDEX);
      for (let yC = 0; yC < cC; yC++) {
        const IC = CC.getActiveUniform(FC, yC);
        if (!IC || -1 !== gC[yC]) continue;
        const wC = IC.name.replace(/\[0\]$/, "");
        for (let cC = 0; cC < IC.size; cC++) {
          const gC = IC.size > 1 ? `${wC}[${cC}]` : IC.name,
            yC = CC.getUniformLocation(FC, gC),
            kC = CC.getUniformLocation(zC, gC);
          yC && kC && hC(CC, kC, IC.type, CC.getUniform(FC, yC))
        }
      }
      CC.useProgram(wC)
    }

    function hC(CC, FC, zC, IC) {
      const wC = ArrayBuffer.isView(IC) ? Array.from(IC) : [Number(IC)];
      switch (zC) {
        case VC.j.FLOAT:
          return void CC.uniform1f(FC, wC[0]);
        case VC.j.FLOAT_VEC2:
          return void CC.uniform2fv(FC, wC);
        case VC.j.FLOAT_VEC3:
          return void CC.uniform3fv(FC, wC);
        case VC.j.FLOAT_VEC4:
          return void CC.uniform4fv(FC, wC);
        case VC.j.FLOAT_MAT3:
          return void CC.uniformMatrix3fv(FC, !1, wC);
        case VC.j.FLOAT_MAT4:
          return void CC.uniformMatrix4fv(FC, !1, wC);
        case VC.j.UNSIGNED_INT:
          return void CC.uniform1ui(FC, wC[0]);
        case VC.j.UNSIGNED_INT_VEC2:
          return void CC.uniform2uiv(FC, wC);
        case VC.j.UNSIGNED_INT_VEC3:
          return void CC.uniform3uiv(FC, wC);
        case VC.j.UNSIGNED_INT_VEC4:
          return void CC.uniform4uiv(FC, wC);
        case VC.j.INT_VEC2:
          return void CC.uniform2iv(FC, wC);
        case VC.j.INT_VEC3:
          return void CC.uniform3iv(FC, wC);
        case VC.j.INT_VEC4:
          return void CC.uniform4iv(FC, wC);
        default:
          CC.uniform1i(FC, wC[0])
      }
    }

    function TC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const cC = CC.getParameter(VC.j.CURRENT_PROGRAM),
        gC = CC.getParameter(VC.j.TRANSFORM_FEEDBACK_BINDING),
        yC = CC.getParameter(VC.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        kC = CC.getParameter(VC.j.COPY_READ_BUFFER_BINDING),
        GC = CC.isEnabled(VC.j.RASTERIZER_DISCARD),
        vC = CC.createTransformFeedback(),
        pC = CC.createBuffer();
      VC.O.inProbe = !0;
      try {
        const cC = CC.getError();
        cC !== VC.j.NO_ERROR && OC(`GL error 0x${cC.toString(16)} pending before the decode probe (the renderer's)`), CC.useProgram(FC), CC.bindTransformFeedback(VC.j.TRANSFORM_FEEDBACK, vC), CC.bindBuffer(VC.j.TRANSFORM_FEEDBACK_BUFFER, pC), CC.bufferData(VC.j.TRANSFORM_FEEDBACK_BUFFER, 12 * zC, VC.j.STREAM_READ), CC.bindBufferBase(VC.j.TRANSFORM_FEEDBACK_BUFFER, 0, pC), CC.enable(VC.j.RASTERIZER_DISCARD), CC.beginTransformFeedback(VC.j.POINTS), IC(), CC.endTransformFeedback(), CC.bindBufferBase(VC.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const gC = CC.getError();
        if (gC !== VC.j.NO_ERROR) return OC(`${wC}: GL error 0x${gC.toString(16)} on the feedback draw`), null;
        const yC = new Float32Array(3 * zC);
        return CC.bindBuffer(VC.j.COPY_READ_BUFFER, pC), CC.getBufferSubData(VC.j.COPY_READ_BUFFER, 0, yC), yC
      } finally {
        GC || CC.disable(VC.j.RASTERIZER_DISCARD), CC.bindTransformFeedback(VC.j.TRANSFORM_FEEDBACK, gC), CC.bindBuffer(VC.j.TRANSFORM_FEEDBACK_BUFFER, yC), CC.bindBuffer(VC.j.COPY_READ_BUFFER, kC), CC.deleteTransformFeedback(vC), CC.deleteBuffer(pC), CC.useProgram(cC), VC.O.inProbe = !1
      }
    }

    function BC(CC, FC, zC, IC) {
      const wC = CC.getParameter(VC.j.COPY_READ_BUFFER_BINDING),
        cC = new Uint8Array(IC);
      return CC.bindBuffer(VC.j.COPY_READ_BUFFER, FC), CC.getBufferSubData(VC.j.COPY_READ_BUFFER, zC, cC), CC.bindBuffer(VC.j.COPY_READ_BUFFER, wC), cC
    }
    const XC = `#version 300 es\nlayout(location = ${VC.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      mC = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      LC = new WeakMap;

    function lC(CC) {
      const FC = LC.get(CC);
      if (void 0 !== FC && (null === FC || CC.isProgram(FC))) return FC;
      VC.O.inProbe = !0;
      let zC = null;
      try {
        zC = qC(CC, XC, mC, "fed", "the record feed")
      } finally {
        VC.O.inProbe = !1
      }
      return LC.set(CC, zC), zC
    }

    function eC(CC, FC) {
      const zC = lC(CC),
        IC = zC ? TC(CC, zC, FC, (() => {
          CC.drawArraysInstanced(VC.j.POINTS, 0, 1, FC)
        }), "decode probe input (the record feed)") : null;
      return IC ? new Uint32Array(IC.buffer) : null
    }

    function sC(CC, FC, zC, IC, wC, cC, gC) {
      const yC = IC.get(VC.G),
        kC = gC.parts.get(cC);
      if (void 0 === kC && gC.parts.size >= VC.s) return;
      const GC = Math.min(wC, VC.D, VC.v - (null !== kC && void 0 !== kC ? kC : 0));
      if (null === yC || void 0 === yC || !yC.buffer || GC <= 0) return;
      const vC = DC(CC, FC, zC);
      if (!vC) return;
      const pC = yC.stride || 12,
        nC = BC(CC, yC.buffer, yC.offset, (GC - 1) * pC + 12),
        MC = new DataView(nC.buffer),
        NC = eC(CC, GC);
      NC || gC.fed.failed++;
      const iC = TC(CC, vC, 4 * GC, (() => {
        CC.drawArraysInstanced(VC.j.POINTS, 0, 4, GC)
      }));
      if (iC) {
        gC.parts.set(cC, (null !== kC && void 0 !== kC ? kC : 0) + GC);
        for (let CC = 0; CC < GC; CC++) {
          const FC = CC * pC,
            zC = [MC.getUint32(FC, !0), MC.getUint32(FC + 4, !0), MC.getUint32(FC + 8, !0)],
            IC = NC ? [NC[3 * CC], NC[3 * CC + 1], NC[3 * CC + 2]] : zC;
          NC && (gC.fed.records++, IC.some(((CC, FC) => CC !== zC[FC])) && (gC.fed.differing++, gC.fed.first.length < 8 && gC.fed.first.push(`part ${cC} instance ${CC}: fed ${IC.map(CF).join(" ")} buffer ${zC.map(CF).join(" ")}`)));
          for (let wC = 0; wC < 4; wC++) {
            const FC = 3 * (4 * CC + wC);
            gC.vertices.push({
              record: IC,
              slot: wC,
              group: cC,
              gpu: [iC[FC], iC[FC + 1], iC[FC + 2]]
            })
          }
        }
      }
    }

    function jC(CC, FC, zC) {
      const IC = CC.getProgramParameter(FC, VC.j.ACTIVE_UNIFORMS),
        wC = CC.getParameter(VC.j.ACTIVE_TEXTURE);
      try {
        for (let wC = 0; wC < IC; wC++) {
          const IC = CC.getActiveUniform(FC, wC);
          if ((null === IC || void 0 === IC ? void 0 : IC.type) !== VC.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const cC = CC.getUniformLocation(FC, IC.name),
            gC = cC ? CC.getUniform(FC, cC) : -1;
          if (gC < 0) continue;
          CC.activeTexture(VC.j.TEXTURE0 + gC);
          const yC = CC.getParameter(VC.j.TEXTURE_BINDING_2D);
          if (yC && VC.M.get(yC) === zC) return yC
        }
        return null
      } finally {
        CC.activeTexture(wC)
      }
    }

    function KC(CC, FC, zC, IC, wC) {
      const cC = new Uint32Array(4 * wC),
        gC = CC.getParameter(VC.j.READ_FRAMEBUFFER_BINDING),
        yC = CC.createFramebuffer();
      CC.bindFramebuffer(VC.j.READ_FRAMEBUFFER, yC), CC.framebufferTexture2D(VC.j.READ_FRAMEBUFFER, VC.j.COLOR_ATTACHMENT0, VC.j.TEXTURE_2D, FC, 0);
      try {
        let FC = 0;
        for (; FC < wC;) {
          const gC = IC + FC,
            yC = gC % zC,
            kC = Math.min(wC - FC, zC - yC);
          CC.readPixels(yC, Math.floor(gC / zC), kC, 1, VC.j.RGBA_INTEGER, VC.j.UNSIGNED_INT, cC.subarray(4 * FC, 4 * (FC + kC))), FC += kC
        }
      } finally {
        CC.bindFramebuffer(VC.j.READ_FRAMEBUFFER, gC), CC.deleteFramebuffer(yC)
      }
      return cC
    }

    function YC(CC, FC, zC, IC, wC, cC) {
      if (cC.parts.size >= VC.s) return;
      const gC = DC(CC, FC, zC);
      if (!gC) return;
      let yC = 6 * VC.v;
      const kC = [];
      for (const [MC, NC] of wC) {
        const CC = Math.min(NC, yC, Math.max(6, 6 * Math.floor(VC.v / wC.length)));
        CC > 0 && (kC.push([MC, CC]), yC -= CC)
      }
      const GC = kC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return CC + zC
        }), 0),
        vC = TC(CC, gC, GC, (() => {
          for (const [FC, zC] of kC) CC.drawArrays(VC.j.POINTS, FC, zC)
        }));
      if (!vC) return;
      let pC = 0;
      for (const [MC, NC] of kC) {
        const FC = Math.floor(MC / 6),
          zC = Math.floor((MC + NC - 1) / 6) - FC + 1,
          wC = KC(CC, IC, VC.g, FC, zC);
        for (let CC = MC; CC < MC + NC; CC++, pC++) {
          var nC;
          const zC = 4 * (Math.floor(CC / 6) - FC),
            IC = [wC[zC], wC[zC + 1], wC[zC + 2]];
          cC.parts.set(wC[zC + 3], (null !== (nC = cC.parts.get(wC[zC + 3])) && void 0 !== nC ? nC : 0) + (CC % 6 === 0 ? 1 : 0)), cC.vertices.push({
            record: IC,
            slot: VC.e[CC % 6],
            group: wC[zC + 3],
            gpu: [vC[3 * pC], vC[3 * pC + 1], vC[3 * pC + 2]]
          })
        }
      }
    }

    function rC(CC) {
      const FC = [],
        zC = new Map;
      for (const IC of CC)
        if ("undefined" !== typeof WebGL2RenderingContext && IC.gl instanceof WebGL2RenderingContext)
          for (const CC of IC.pages) zC.set("buf" === CC.kind ? CC.buffer : CC.texture, {
            page: CC,
            gl: IC.gl
          });
      for (const [IC, {
          page: wC,
          gl: cC
        }] of zC) {
        const CC = VC.$.get(IC);
        if (!CC) {
          FC.push(`${wC.kind}#${(0,VC.R)(IC)}: no CPU copy (${VC.O.uncopied} pages over the copy budget)`);
          continue
        }
        if ("buf" === wC.kind) {
          FC.push(AC(`buf#${CC.id}`, CC, BC(cC, wC.buffer, 0, CC.bytes.length)));
          continue
        }
        const zC = KC(cC, wC.texture, CC.width, 0, CC.width * CC.height),
          gC = 16 === CC.texelBytes ? new Uint8Array(zC.buffer) : new Uint8Array(new Uint16Array(zC).buffer);
        FC.push(AC(`tex#${CC.id} (${16===CC.texelBytes?"records":"light"})`, CC, gC))
      }
      for (const IC of FC) OC(`page readback ${IC}`)
    }

    function AC(CC, FC, zC) {
      let IC = 0,
        wC = 0;
      for (let kC = 0; kC < FC.bytes.length; kC += VC.n) {
        IC++;
        const CC = Math.min(kC + VC.n, FC.bytes.length);
        SC(FC.bytes.subarray(kC, CC)) !== SC(zC.subarray(kC, CC)) && wC++
      }
      const cC = `${CC} ${FC.bytes.length} B cpu ${SC(FC.bytes).toString(16)} gpu ${SC(zC).toString(16)}, ${wC}/${IC} blocks differ${FC.missed?`, ${FC.missed} GPU-side writes uncopied`:""}`;
      if (0 === wC) return cC;
      const {
        count: gC,
        offsets: yC
      } = PC(FC.bytes, zC);
      return bC([`${cC}: ${gC} bytes differ`, ...yC.map((CC => `  +${CC}: cpu ${WC(FC.bytes,CC)} | gpu ${WC(zC,CC)}`))].join("\n")), `${cC}: ${gC} bytes differ, first at ${yC.join(", ")} (context in the saved file)`
    }

    function oC(CC) {
      if (0 === CC.vertices.length) return void OC(`decode probe (${CC.reason}): no terrain draw probed (${CC.draws.length} seen)`);
      const FC = UC(CC.vertices),
        zC = FC.byDirection.map(((CC, FC) => CC ? `${gC[FC]} ${CC}` : "")).filter(Boolean).join(" "),
        IC = Object.entries(FC.byBand).map((CC => {
          let [FC, zC] = CC;
          return `${FC}: ${zC}`
        })).join(" ");
      if (OC(`decode probe (${CC.reason}): ${FC.mismatches}/${FC.vertices} vertices differ from the CPU decode over ${CC.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (FC.mismatches ? ` by direction [${zC}] diagonal [0: ${FC.byDiagonal[0]} 1: ${FC.byDiagonal[1]}] extent [${IC}]` : "")), CC.fed.records > 0 || CC.fed.failed > 0) {
        OC(`decode probe input: ${CC.fed.differing}/${CC.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (CC.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (CC.fed.failed ? `; the feed failed on ${CC.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const FC of CC.fed.first) OC(`  ${FC}`)
      }
      for (const wC of FC.first) {
        const [CC, FC, zC] = wC.record;
        OC(`  mismatch part ${wC.group} r0 ${CC.toString(16)} r1 ${FC.toString(16)} r2 ${zC.toString(16)} slot ${wC.slot} (${gC[yC(zC)]}): expected ${wC.expected.map(FF).join(",")} gpu ${wC.gpu.map(FF).join(",")}`)
      }
      bC(`decode probe translations: ${[...FC.translations].map((CC=>{let[FC,zC]=CC;return`${FC}: ${zC.map(FF).join(",")}`})).join("; ")}`)
    }

    function CF(CC) {
      return CC.toString(16)
    }

    function FF(CC) {
      return Number.isInteger(CC) ? String(CC) : CC.toFixed(3)
    }

    function zF(CC) {
      OC(`draw ranges (${CC.reason}): ${CC.terrainDraws} terrain draws in the frame, the first ${CC.draws.length} here`);
      for (const FC of CC.draws) {
        const CC = FC.Tn.slice(0, 8).map((CC => {
            let [FC, zC] = CC;
            return `${FC}+${zC}`
          })).join(" "),
          zC = FC.Tn.length > 8 ? ` (+${FC.Tn.length-8} ranges)` : "";
        OC(`  ${(0,VC._)(FC.program)} ${FC.program.terrain} ${FC.call} ${CC}${zC} x${FC.instances}${FC.group>=0?` part ${FC.group} chunk ${FC.chunk}`:""} | ${FC.attributes.join(" | ")}`)
      }
    }

    function IF(CC) {
      return null !== VC.O.pendingCheck ? Promise.resolve() : new Promise((FC => {
        let zC = !1;
        const IC = {
          reason: CC,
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
        VC.O.pendingCheck = IC;
        const wC = () => {
            VC.O.pendingCheck = null;
            try {
              zF(IC), oC(IC);
              IC.draws.some((CC => "undefined" !== typeof WebGL2RenderingContext && CC.gl instanceof WebGL2RenderingContext)) || 0 === IC.draws.length ? rC(IC.draws) : OC("page readback: none on WebGL1 (no buffer readback)")
            } catch (CC) {
              OC(`check failed: ${String(CC)}`)
            }
            FC()
          },
          cC = () => {
            if (IC.draws.length > 0 && !zC) return zC = !0, void setTimeout(wC, 0);
            zC || requestAnimationFrame(cC)
          };
        requestAnimationFrame(cC), setTimeout((() => {
          zC || (zC = !0, wC())
        }), 5e3)
      }))
    }
    var wF = zC(8451);
    let cF = !1;
    const gF = new WeakMap,
      yF = new WeakMap,
      kF = new WeakMap,
      GF = {
        gl: 0,
        lost: 0
      };
    let vF = {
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
      pF = {
        buffer: 0,
        texture: 0
      },
      nF = 0;

    function MF() {
      const CC = vF;
      return vF = {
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
      }, CC
    }

    function NF() {
      const CC = pF;
      return pF = {
        buffer: 0,
        texture: 0
      }, CC
    }

    function iF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (CC instanceof ArrayBuffer) return new Uint8Array(CC, FC, zC || void 0);
      if (!ArrayBuffer.isView(CC)) return null;
      const IC = "BYTES_PER_ELEMENT" in CC ? CC.BYTES_PER_ELEMENT : 1,
        wC = CC.byteOffset + FC * IC,
        cC = zC ? zC * IC : CC.byteLength - FC * IC;
      return new Uint8Array(CC.buffer, wC, Math.max(0, cC))
    }

    function tF(CC) {
      switch (CC) {
        case VC.j.ARRAY_BUFFER:
          return VC.j.ARRAY_BUFFER_BINDING;
        case VC.j.ELEMENT_ARRAY_BUFFER:
          return VC.j.ELEMENT_ARRAY_BUFFER_BINDING;
        case VC.j.COPY_READ_BUFFER:
          return VC.j.COPY_READ_BUFFER_BINDING;
        case VC.j.COPY_WRITE_BUFFER:
          return VC.j.COPY_WRITE_BUFFER_BINDING;
        case VC.j.UNIFORM_BUFFER:
          return VC.j.UNIFORM_BUFFER_BINDING;
        case VC.j.PIXEL_UNPACK_BUFFER:
          return VC.j.PIXEL_UNPACK_BUFFER_BINDING;
        case VC.j.TRANSFORM_FEEDBACK_BUFFER:
          return VC.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
        default:
          return 0
      }
    }

    function JF(CC, FC) {
      const zC = tF(FC);
      return zC ? CC.getParameter(zC) : null
    }

    function fF(CC) {
      const FC = VC.$.get(CC);
      FC && (VC.O.shadowBytes -= FC.bytes.length, VC.$.delete(CC))
    }

    function UF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      fF(CC), VC.O.shadowBytes + FC > VC.J ? VC.O.uncopied++ : (VC.O.shadowBytes += FC, VC.$.set(CC, {
        id: (0, VC.R)(CC),
        bytes: new Uint8Array(FC),
        width: zC,
        height: IC,
        texelBytes: wC,
        missed: 0
      }))
    }

    function SF(CC, FC) {
      for (const zC of ["deleteBuffer", "deleteTexture"])(0, wF.k)(CC, zC, (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return zC[0] && fF(zC[0]), (0, wF.i)(CC, this, zC)
      }));
      (0, wF.k)(CC, "shaderSource", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return zC[0] && "string" === typeof zC[1] && gF.set(zC[0], zC[1]), (0, wF.i)(CC, this, zC)
      })), (0, wF.k)(CC, "attachShader", (CC => function() {
        for (var FC, zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
        const cC = IC[0],
          gC = null !== (FC = yF.get(cC)) && void 0 !== FC ? FC : [];
        return gC.push(IC[1]), yF.set(cC, gC), (0, wF.i)(CC, this, IC)
      })), (0, wF.k)(CC, "linkProgram", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        return VC.O.inProbe || HF(this, zC[0]), wC
      })), (0, wF.k)(CC, "bufferData", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        if (!VC.O.inProbe) {
          const CC = JF(this, zC[0]);
          if (CC) {
            var cC, gC, yC;
            const FC = "number" === typeof zC[1] ? null : iF(zC[1], null !== (cC = zC[3]) && void 0 !== cC ? cC : 0, null !== (gC = zC[4]) && void 0 !== gC ? gC : 0);
            var kC;
            if (UF(CC, "number" === typeof zC[1] ? zC[1] : null !== (yC = null === FC || void 0 === FC ? void 0 : FC.length) && void 0 !== yC ? yC : 0), FC) null === (kC = VC.$.get(CC)) || void 0 === kC || kC.bytes.set(FC)
          }
        }
        return wC
      })), (0, wF.k)(CC, "bufferSubData", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        if (!VC.O.inProbe) {
          var cC, gC;
          const CC = JF(this, zC[0]),
            FC = CC ? VC.$.get(CC) : void 0,
            IC = iF(zC[2], null !== (cC = zC[3]) && void 0 !== cC ? cC : 0, null !== (gC = zC[4]) && void 0 !== gC ? gC : 0);
          if (FC && IC) {
            const CC = zC[1];
            FC.bytes.set(IC.subarray(0, Math.max(0, FC.bytes.length - CC)), CC), VF("buffer", FC, CC, IC.length)
          }
        }
        return wC
      })), FC && ((0, wF.k)(CC, "copyBufferSubData", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        if (!VC.O.inProbe) {
          const [CC, FC, IC, wC, cC] = zC, gC = JF(this, CC), yC = JF(this, FC), kC = gC ? VC.$.get(gC) : void 0, GC = yC ? VC.$.get(yC) : void 0;
          GC && (kC ? GC.bytes.set(kC.bytes.slice(IC, IC + cC), wC) : GC.missed++)
        }
        return wC
      })), (0, wF.k)(CC, "texStorage2D", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC),
          [, , cC, gC, yC] = zC;
        if (!VC.O.inProbe && (cC === VC.j.RGBA32UI || cC === VC.j.RGBA16UI)) {
          const CC = this.getParameter(VC.j.TEXTURE_BINDING_2D),
            FC = cC === VC.j.RGBA32UI ? 16 : 8;
          CC && (VC.M.set(CC, FC), UF(CC, gC * yC * FC, gC, yC, FC))
        }
        return wC
      })), (0, wF.k)(CC, "texSubImage2D", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        return !VC.O.inProbe && zC.length >= 9 && zC[0] === VC.j.TEXTURE_2D && 0 === zC[1] && WF(this, zC), wC
      })), (0, wF.k)(CC, "copyTexSubImage2D", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = zC[0] === VC.j.TEXTURE_2D ? this.getParameter(VC.j.TEXTURE_BINDING_2D) : null,
          cC = wC ? VC.$.get(wC) : void 0;
        return cC && cC.missed++, (0, wF.i)(CC, this, zC)
      })));
      for (const zC of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, wF.k)(CC, zC, (CC => function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        const cC = (0, wF.i)(CC, this, IC);
        return VC.O.inProbe || OF(this, zC, IC), cC
      }));
      (0, wF.k)(CC, "getExtension", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        const wC = (0, wF.i)(CC, this, zC);
        return wC && "object" === typeof wC && PF(this, zC[0], wC), wC
      }))
    }

    function PF(CC, FC, zC) {
      const IC = {
        WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
        ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
      };
      if (FC in IC && !zC.bloxdRenderDebug) {
        zC.bloxdRenderDebug = !0;
        for (const wC of IC[FC]) {
          const FC = zC[wC];
          "function" === typeof FC && (zC[wC] = function() {
            for (var IC = arguments.length, cC = new Array(IC), gC = 0; gC < IC; gC++) cC[gC] = arguments[gC];
            const yC = (0, wF.i)(FC, zC, cC);
            return VC.O.inProbe || OF(CC, wC, cC), yC
          })
        }
      }
    }

    function WF(CC, FC) {
      var zC;
      const IC = CC.getParameter(VC.j.TEXTURE_BINDING_2D),
        wC = IC ? VC.$.get(IC) : void 0;
      if (!wC) return;
      const [, , cC, gC, yC, kC] = FC;
      let GC = iF(FC[8], null !== (zC = FC[9]) && void 0 !== zC ? zC : 0);
      if (null === GC && "number" === typeof FC[8]) {
        const zC = JF(CC, VC.j.PIXEL_UNPACK_BUFFER),
          IC = zC ? VC.$.get(zC) : void 0;
        GC = IC ? IC.bytes.subarray(FC[8]) : null
      }
      if (null === GC) return void wC.missed++;
      const vC = CC.getParameter(VC.j.UNPACK_ROW_LENGTH) || yC,
        pC = CC.getParameter(VC.j.UNPACK_SKIP_ROWS),
        nC = CC.getParameter(VC.j.UNPACK_SKIP_PIXELS),
        MC = wC.texelBytes;
      for (let NC = 0; NC < kC; NC++) {
        const CC = ((pC + NC) * vC + nC) * MC,
          FC = ((gC + NC) * wC.width + cC) * MC;
        wC.bytes.set(GC.subarray(CC, CC + yC * MC), FC)
      }
      VF("texture", wC, (gC * wC.width + cC) * MC, yC * kC * MC)
    }

    function VF(CC, FC, zC, IC) {
      pF[CC] += IC, nF < 32 && FC.bytes.length >= 1 << 20 && (nF++, bC(`upload ${CC} #${FC.id} +${zC} ${IC} B`))
    }

    function aF(CC) {
      if (!CC.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(CC) || /in uvec3 _p2vs_location0\b/.test(CC) ? "inst" : "tex"
    }

    function HF(CC, FC) {
      var zC, IC, wC;
      "undefined" !== typeof HTMLCanvasElement && CC.canvas instanceof HTMLCanvasElement && uF(CC.canvas), VC.O.context ??= CC;
      const cC = null !== (zC = yF.get(FC)) && void 0 !== zC ? zC : [];
      let gC = "",
        yC = "";
      for (const vC of cC) {
        var kC;
        const CC = null !== (kC = gF.get(vC)) && void 0 !== kC ? kC : "";
        /\bgl_Position\b/.test(CC) ? gC = CC : yC = CC
      }
      const GC = {
        id: (0, VC.R)(FC),
        name: null !== (IC = null === (wC = VC.E.exec(gC)) || void 0 === wC ? void 0 : wC[1]) && void 0 !== IC ? IC : null,
        gl: CC,
        vertex: gC,
        fragment: yC,
        terrain: aF(gC),
        checked: !1,
        firstDraw: !1
      };
      if (kF.set(FC, GC), VC.V.push([FC, GC]), null !== GC.terrain) {
        const FC = cC.map((FC => {
          var zC;
          return null !== (zC = CC.getShaderInfoLog(FC)) && void 0 !== zC ? zC : ""
        })).filter((CC => "" !== CC.trim()));
        FC.length > 0 && bC(`program ${(0,VC._)(GC)} (${GC.terrain}) shader logs:\n${xC(FC.join("\n"))}`)
      }
    }

    function RF(CC, FC, zC) {
      var IC;
      if (zC.checked) return;
      zC.checked = !0;
      const wC = CC.getProgramParameter(FC, VC.j.LINK_STATUS),
        cC = (null !== (IC = CC.getProgramInfoLog(FC)) && void 0 !== IC ? IC : "").trim();
      var gC;
      null === zC.terrain && wC || (OC(`program ${(0,VC._)(zC)} ${null!==(gC=zC.terrain)&&void 0!==gC?gC:"other"} link ${wC?"ok":"FAILED"}${cC?`: ${xC(cC,300)}`:""}`), cC && bC(`program ${(0,VC._)(zC)} link log:\n${xC(cC)}`))
    }

    function OF(CC, FC, zC) {
      var IC;
      const wC = CC.getParameter(VC.j.CURRENT_PROGRAM),
        cC = wC ? kF.get(wC) : void 0;
      if (!wC || !cC) return;
      const gC = null !== (IC = cC.terrain) && void 0 !== IC ? IC : "other",
        {
          Tn: yC,
          instances: kC
        } = ZF(FC, zC),
        GC = "inst" === cC.terrain ? kC : yC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return CC + zC
        }), 0) / 6;
      if (vF[gC].draws++, vF[gC].faces += GC, null === cC.terrain) return;
      if (VC.O.context = CC, !cC.firstDraw) {
        cC.firstDraw = !0, RF(CC, wC, cC), bF || (bF = !0, OC(xF(CC)));
        const zC = CC.getError();
        zC !== VC.j.NO_ERROR && GF.gl < wF.d && (GF.gl++, OC(`GL error 0x${zC.toString(16)} after program ${(0,VC._)(cC)}'s first terrain draw (${FC})`))
      }
      const vC = VC.O.pendingCheck;
      null !== vC && (vC.terrainDraws++, vC.draws.length < wF.e && QC(CC, wC, cC, FC, yC, kC))
    }
    let bF = !1;

    function xF(CC) {
      var FC;
      const zC = CC.getParameter(VC.j.DEPTH_FUNC);
      let IC = "default framebuffer";
      if ("DRAW_FRAMEBUFFER" in CC && CC.getParameter(VC.j.DRAW_FRAMEBUFFER_BINDING)) {
        const FC = CC;
        IC = FC.getFramebufferAttachmentParameter(VC.j.DRAW_FRAMEBUFFER, VC.j.DEPTH_ATTACHMENT, VC.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(FC.getFramebufferAttachmentParameter(VC.j.DRAW_FRAMEBUFFER,VC.j.DEPTH_ATTACHMENT,VC.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(FC.getFramebufferAttachmentParameter(VC.j.DRAW_FRAMEBUFFER,VC.j.DEPTH_ATTACHMENT,VC.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
      }
      const wC = CC.getParameter(VC.j.DEPTH_CLEAR_VALUE);
      return `depth ${null!==(FC={513:"less",514:"equal",515:"lequal",516:"greater",518:"gequal",519:"always"}[zC])&&void 0!==FC?FC:`
      0x $ {
        zC.toString(16)
      }
      `} clear ${wC}${516===zC||518===zC?" (reverse-Z)":""}, samples ${String(CC.getParameter(VC.j.SAMPLES))}, ${IC}`
    }

    function ZF(CC, FC) {
      switch (CC) {
        case "drawArrays":
          return {
            Tn: [
              [FC[1], FC[2]]
            ], instances: 1
          };
        case "drawArraysInstanced":
        case "drawArraysInstancedANGLE":
          return {
            Tn: [
              [FC[1], FC[2]]
            ], instances: FC[3]
          };
        case "drawElements":
          return {
            Tn: [
              [0, FC[1]]
            ], instances: 1
          };
        case "drawElementsInstanced":
        case "drawElementsInstancedANGLE":
          return {
            Tn: [
              [0, FC[1]]
            ], instances: FC[4]
          };
        case "multiDrawArraysWEBGL": {
          const CC = FC[1],
            zC = FC[3],
            IC = FC[2],
            wC = FC[4],
            cC = [];
          for (let gC = 0; gC < FC[5]; gC++) cC.push([CC[IC + gC], zC[wC + gC]]);
          return {
            Tn: cC,
            instances: 1
          }
        }
        default:
          return {
            Tn: [], instances: 0
          }
      }
    }

    function EF() {
      if (!VC.O.context) return;
      let CC = 0,
        FC = 0;
      for (const [zC, IC] of VC.V) !IC.gl.isContextLost() && IC.gl.isProgram(zC) && (FC++, RF(IC.gl, zC, IC), null !== IC.terrain && CC++);
      OC(`programs: ${FC} live of ${VC.V.length} linked, ${CC} packed terrain; CPU page copies ${Math.round(VC.O.shadowBytes/1048576)} MiB (${VC.O.uncopied} over budget)`)
    }

    function QF(CC) {
      var FC;
      const zC = [],
        IC = CC.getExtension("WEBGL_debug_renderer_info"),
        wC = IC ? CC.getParameter(IC.UNMASKED_VENDOR_WEBGL) : "(masked)",
        cC = IC ? CC.getParameter(IC.UNMASKED_RENDERER_WEBGL) : "(masked)";
      zC.push(`GL ${String(CC.getParameter(CC.VERSION))} | ${String(CC.getParameter(CC.SHADING_LANGUAGE_VERSION))} | ${String(CC.getParameter(CC.VENDOR))} / ${String(CC.getParameter(CC.RENDERER))}`), zC.push(`GL unmasked ${wC} / ${cC}`);
      const gC = [
        ["MAX_TEXTURE_SIZE", CC.MAX_TEXTURE_SIZE],
        ["MAX_VERTEX_ATTRIBS", CC.MAX_VERTEX_ATTRIBS],
        ["MAX_VERTEX_UNIFORM_VECTORS", CC.MAX_VERTEX_UNIFORM_VECTORS],
        ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", CC.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
        ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", CC.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
        ["MAX_VARYING_VECTORS", CC.MAX_VARYING_VECTORS],
        ["MAX_RENDERBUFFER_SIZE", CC.MAX_RENDERBUFFER_SIZE]
      ];
      "MAX_UNIFORM_BLOCK_SIZE" in CC && gC.push(["MAX_UNIFORM_BLOCK_SIZE", CC.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", CC.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", CC.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", CC.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), zC.push(`GL limits ${gC.map((FC=>{let[zC,IC]=FC;return`${zC} ${String(CC.getParameter(IC))}`})).join(", ")}`);
      const yC = (FC, zC) => {
        const IC = CC.getShaderPrecisionFormat(FC, CC.HIGH_FLOAT),
          wC = CC.getShaderPrecisionFormat(FC, CC.HIGH_INT);
        return `${zC} highp float ${IC?`${IC.rangeMin}/${IC.rangeMax}/${IC.precision}`:"?"} int ${wC?`${wC.rangeMin}/${wC.rangeMax}/${wC.precision}`:"?"}`
      };
      zC.push(`GL precision ${yC(CC.VERTEX_SHADER,"VS")}, ${yC(CC.FRAGMENT_SHADER,"FS")}`);
      const kC = CC.getContextAttributes();
      return zC.push(`GL context ${JSON.stringify(kC)} drawingBuffer ${CC.drawingBufferWidth}x${CC.drawingBufferHeight}${"drawingBufferFormat"in CC?` format 0x${Number(CC.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in CC?` ${String(CC.drawingBufferColorSpace)}`:""}`), zC.push(`GL extensions ${(null!==(FC=CC.getSupportedExtensions())&&void 0!==FC?FC:[]).join(" ")}`), zC
    }
    const DF = new WeakSet;

    function uF(CC) {
      if (!DF.has(CC)) {
        DF.add(CC);
        for (const FC of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) CC.addEventListener(FC, (CC => {
          GF.lost < wF.d && (GF.lost++, OC(`${FC}${"statusMessage"in CC?`: ${String(CC.statusMessage)}`:""}`))
        }))
      }
    }
    var qF = zC(7799),
      dF = zC(8467);
    const hF = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let TF = !1;
    const BF = new WeakSet,
      XF = new WeakMap,
      mF = new WeakMap,
      LF = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let lF = 0,
      eF = !1,
      sF = null,
      jF = {
        draws: 0,
        faces: 0
      };

    function KF() {
      const CC = jF;
      return jF = {
        draws: 0,
        faces: 0
      }, CC
    }

    function YF(CC) {
      const FC = globalThis[CC];
      return null === FC || void 0 === FC ? void 0 : FC.prototype
    }

    function rF(CC) {
      return CC && "function" === typeof CC[Symbol.iterator] ? [...CC].sort().join(" ") : ""
    }

    function AF(CC, FC) {
      const zC = null !== CC && void 0 !== CC ? CC : {},
        IC = null !== FC && void 0 !== FC ? FC : Object.keys(Object.getPrototypeOf(zC)).concat(Object.keys(zC));
      return [...new Set(IC)].filter((CC => "number" === typeof zC[CC])).map((CC => `${CC} ${String(zC[CC])}`)).join(", ")
    }

    function oF(CC) {
      var FC;
      const zC = null !== (FC = CC.info) && void 0 !== FC ? FC : {};
      OC(`WebGPU adapter ${["vendor","architecture","device","description"].map((CC=>{var FC;return`${CC} "${String(null!==(FC=zC[CC])&&void 0!==FC?FC:"")}"`})).join(" ")}${CC.isFallbackAdapter?" (fallback)":""}`), OC(`WebGPU adapter features ${rF(CC.features)}`), OC(`WebGPU adapter limits ${AF(CC.limits,hF)}`), bC(`WebGPU adapter all limits ${AF(CC.limits,null)}`)
    }

    function Cz(CC) {
      OC(`WebGPU device features ${rF(CC.features)}`), OC(`WebGPU device limits ${AF(CC.limits,hF)}`);
      CC.addEventListener("uncapturederror", (CC => {
        if (LF.uncaptured < wF.d) {
          var FC, zC, IC;
          LF.uncaptured++;
          const wC = CC.error;
          OC(`WebGPU uncaptured ${null!==(FC=null===wC||void 0===wC||null===(zC=wC.constructor)||void 0===zC?void 0:zC.name)&&void 0!==FC?FC:"error"}: ${xC(String(null!==(IC=null===wC||void 0===wC?void 0:wC.message)&&void 0!==IC?IC:""),600)}`)
        }
      }));
      const FC = CC.lost;
      null === FC || void 0 === FC || FC.then((CC => {
        var FC;
        OC(`WebGPU device lost (${String(CC.reason)}): ${xC(String(null!==(FC=CC.message)&&void 0!==FC?FC:""),600)}`)
      }))
    }

    function Fz(CC, FC) {
      const zC = FC.includes("decodeQuad");
      zC && BF.add(CC);
      const IC = CC.getCompilationInfo;
      null === IC || void 0 === IC || IC.call(CC).then((CC => {
        if (0 === CC.messages.length && !zC) return;
        const FC = {};
        for (const zC of CC.messages) {
          var IC;
          FC[String(zC.type)] = (null !== (IC = FC[String(zC.type)]) && void 0 !== IC ? IC : 0) + 1
        }
        const wC = CC.messages.map((CC => `${String(CC.type)} ${String(CC.lineNum)}:${String(CC.linePos)} ${String(CC.message)}`)).join("\n");
        LF.compile < wF.d && (LF.compile++, OC(`WebGPU ${zC?"terrain ":""}shader module compiled: ${JSON.stringify(FC)}${wC?` first: ${xC(wC.split("\n")[0],300)}`:""}`)), wC && bC(`WebGPU shader module messages:\n${xC(wC)}`)
      }))
    }

    function zz(CC, FC) {
      var zC;
      const IC = null !== (zC = FC.vertex) && void 0 !== zC ? zC : {};
      if (IC.module && BF.has(IC.module)) {
        var wC;
        const zC = String(null !== (wC = IC.entryPoint) && void 0 !== wC ? wC : "");
        if (zC.startsWith("vs_packed") && XF.set(CC, zC), !eF) {
          var cC, gC, yC, kC, GC;
          eF = !0;
          const CC = null !== (cC = FC.depthStencil) && void 0 !== cC ? cC : {},
            IC = null !== (gC = FC.multisample) && void 0 !== gC ? gC : {},
            wC = String(null !== (yC = CC.depthCompare) && void 0 !== yC ? yC : "");
          OC(`WebGPU terrain pipeline ${zC}: depth ${String(null!==(kC=CC.format)&&void 0!==kC?kC:"none")} ${wC}${wC.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(GC=IC.count)&&void 0!==GC?GC:1)}`)
        }
      }
    }

    function Iz(CC, FC) {
      var zC, IC, wC;
      if (LF.rejected >= wF.d) return;
      LF.rejected++;
      const {
        reason: cC,
        message: gC
      } = null !== FC && void 0 !== FC ? FC : {}, yC = String(null !== (zC = (null !== (IC = CC.vertex) && void 0 !== IC ? IC : {}).entryPoint) && void 0 !== zC ? zC : "");
      OC(`WebGPU pipeline "${String(null!==(wC=CC.label)&&void 0!==wC?wC:"")}" ${yC} rejected (${String(null!==cC&&void 0!==cC?cC:"no reason")}): ${xC(String(null!==gC&&void 0!==gC?gC:FC),600)}`)
    }

    function wz(CC) {
      (0, wF.k)(CC, "setPipeline", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return mF.set(this, zC[0]), (0, wF.i)(CC, this, zC)
      }));
      for (const FC of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, wF.k)(CC, FC, (CC => function() {
        const zC = mF.get(this),
          IC = zC ? XF.get(zC) : void 0;
        for (var wC = arguments.length, cC = new Array(wC), gC = 0; gC < wC; gC++) cC[gC] = arguments[gC];
        return void 0 !== IC && cz(FC, IC, cC), (0, wF.i)(CC, this, cC)
      }))
    }

    function cz(CC, FC, zC) {
      var IC;
      (jF.draws++, "draw" === CC || "drawIndexed" === CC) && (jF.faces += zC[0] * (null !== (IC = zC[1]) && void 0 !== IC ? IC : 1) / 6);
      if (null !== sF && sF.length < wF.e) {
        const IC = ("draw" === CC ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === CC ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((FC, IC) => {
          const wC = CC.endsWith("Indirect") ? zC[1] : zC[IC];
          return `${FC} ${String(null!==wC&&void 0!==wC?wC:"instances"===FC?1:0)}`
        }));
        sF.push(`  ${FC} ${CC} ${IC.join(" ")}`)
      }
    }

    function gz(CC) {
      if (null !== sF) return Promise.resolve();
      const FC = [];
      return sF = FC, new Promise((zC => {
        setTimeout((() => {
          sF = null, OC(`WebGPU draw ranges (${CC}): ${FC.length} terrain draws recorded in a second (first ${wF.e}; bundles replay without new ones)`);
          for (const CC of FC) OC(CC);
          zC()
        }), 1e3)
      }))
    }

    function yz() {
      if (TF || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      TF = !0, (0, wF.k)(YF("GPU"), "requestAdapter", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return (0, wF.i)(CC, this, zC).then((CC => {
          var FC;
          CC ? oF(CC) : OC(`WebGPU requestAdapter(${JSON.stringify(null!==(FC=zC[0])&&void 0!==FC?FC:{})}) gave none`);
          return CC
        }))
      })), (0, wF.k)(YF("GPUAdapter"), "requestDevice", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return (0, wF.i)(CC, this, zC).then((CC => (Cz(CC), CC)), (CC => {
          throw OC(`WebGPU requestDevice failed: ${String(CC)}`), CC
        }))
      }));
      const CC = YF("GPUDevice");
      (0, wF.k)(CC, "createShaderModule", (CC => function() {
        for (var FC, zC, IC = arguments.length, wC = new Array(IC), cC = 0; cC < IC; cC++) wC[cC] = arguments[cC];
        const gC = (0, wF.i)(CC, this, wC);
        return Fz(gC, String(null !== (FC = (null !== (zC = wC[0]) && void 0 !== zC ? zC : {}).code) && void 0 !== FC ? FC : "")), gC
      })), (0, wF.k)(CC, "createRenderPipeline", (CC => function() {
        for (var FC, zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
        const cC = (0, wF.i)(CC, this, IC);
        return zz(cC, null !== (FC = IC[0]) && void 0 !== FC ? FC : {}), cC
      })), (0, wF.k)(CC, "createRenderPipelineAsync", (CC => function() {
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        return (0, wF.i)(CC, this, zC).then((CC => {
          var FC;
          return zz(CC, null !== (FC = zC[0]) && void 0 !== FC ? FC : {}), CC
        }), (CC => {
          var FC;
          throw Iz(null !== (FC = zC[0]) && void 0 !== FC ? FC : {}, CC), CC
        }))
      })), (0, wF.k)(YF("GPUCanvasContext"), "configure", (CC => function() {
        for (var FC, zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
        const cC = null !== (FC = IC[0]) && void 0 !== FC ? FC : {};
        var gC, yC;
        lF++ < 3 && OC(`WebGPU canvas ${String(cC.format)} ${String(null!==(gC=cC.colorSpace)&&void 0!==gC?gC:"srgb")} alpha ${String(null!==(yC=cC.alphaMode)&&void 0!==yC?yC:"opaque")}`);
        return (0, wF.i)(CC, this, IC)
      })), wz(YF("GPURenderPassEncoder")), wz(YF("GPURenderBundleEncoder"))
    }
    const kz = 1e4,
      Gz = 6e4,
      vz = 5e3,
      pz = 3e3,
      nz = 100;
    let Mz = null,
      Nz = !1,
      iz = {
        ...qF.b
      },
      tz = !1,
      Jz = null,
      fz = 0,
      Uz = () => {};
    const Sz = new Promise((CC => {
      Uz = CC
    }));

    function Pz() {
      var CC;
      Nz || (Nz = !0, iz = Object.assign(window.bloxdRenderDebug ??= {
        ...qF.b
      }, {
        faceCull: "0" === (0, cC.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (CC = (0, cC.n)("adrenoProbe")) && void 0 !== CC ? CC : ""
      }), OC("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), cF || "undefined" === typeof window || (cF = !0, "undefined" !== typeof WebGL2RenderingContext && SF(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && SF(WebGLRenderingContext.prototype, !1)), yz(), (0, cC.d)("renderProbe", (() => {
        Oz("console")
      })), Hz(), setInterval(Ez, vz))
    }

    function Wz(CC) {
      var FC, zC;
      Pz(), Mz = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.backend) && void 0 !== FC ? FC : null;
      const IC = `, renderer param ${null!==(zC=(0,cC.n)("renderer"))&&void 0!==zC?zC:"none"}, faceCull ${"0"===iz.faceCull?"off (whole parts)":"on"}, adrenoProbe ${iz.adrenoProbe||"none"}`;
      OC(`${(0,dF.c)(CC)}${null===CC?"":IC}`)
    }

    function Vz() {
      const CC = performance.now(),
        FC = az(Sz, kz, Gz).then((FC => Oz(`${Math.round((performance.now()-CC)/1e3)} s after playable${FC?"":", no terrain drawn yet"}`)));
      (0, wC.d)(OC, (async () => {
        await FC, await Jz
      }))
    }
    async function az(CC, FC, zC) {
      const wC = (0, IC.e)(zC).then((() => !1));
      return await (0, IC.e)(FC), Promise.race([CC.then((() => !0)), wC])
    }

    function Hz() {
      requestAnimationFrame((() => {
        fz++, Hz()
      }))
    }

    function Rz() {
      var CC, FC, zC;
      if (tz) return;
      (tz = !0, OC(`renderer caps ${null!==(CC=iz.caps)&&void 0!==CC?CC:"(not noted)"}; terrain fetch ${null!==(FC=iz.fetch)&&void 0!==FC?FC:"(not noted)"}`), iz.adrenoProbe) && OC(`adrenoProbe ${iz.adrenoProbe} asked; in force (storage fetch only): ${null!==(zC=iz.probe)&&void 0!==zC?zC:"(not noted)"}`);
      const IC = VC.O.context;
      if (IC) {
        for (const CC of QF(IC)) OC(CC);
        EF()
      }
    }

    function Oz(CC) {
      return Jz ??= bz(CC).catch((FC => {
        OC(`check (${CC}) failed: ${String(FC)}`)
      })).finally((() => {
        Jz = null
      })), Jz
    }
    async function bz(CC) {
      Rz(), "webgpu" === Mz ? (xz(), "1" === iz.slotCheck && OC("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), iz.slotCheck = "1", await gz(CC), await Zz()) : await IF(CC), OC(`check (${CC}) done: bloxdDebug.save() downloads it all`)
    }

    function xz() {
      void 0 !== iz.slotCheck && "1" !== iz.slotCheck && (OC(iz.slotCheck), delete iz.slotCheck)
    }
    async function Zz() {
      await (0, qF.h)(iz, "slotCheck", ["1"], pz, nz), "1" !== iz.slotCheck ? xz() : OC(`slot check: no answer in ${pz} ms (only the storage fetch has one; a later answer logs on its own)`)
    }

    function Ez() {
      const CC = CC => fz ? (CC / fz).toFixed(1) : "0",
        FC = KF(),
        zC = MF(),
        IC = NF();
      xz(), ("webgpu" === Mz ? FC.draws : zC.inst.draws + zC.tex.draws) > 0 && Uz();
      const wC = "webgpu" === Mz ? [`terrain ${CC(FC.draws)} draws ${CC(FC.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((CC => zC[CC].draws > 0)).map((FC => `${FC} ${CC(zC[FC].draws)} draws ${CC(zC[FC].faces)} faces a frame`));
      OC(`${fz} frames: ${wC.join(", ")||"no draws"}; uploaded ${Math.round(IC.buffer/1024)} KiB to buffers, ${Math.round(IC.texture/1024)} KiB to data textures`), fz = 0
    }
  },
  8446: (CC, FC, zC) => {
    zC.d(FC, {
      $: () => UC,
      D: () => MC,
      E: () => tC,
      G: () => gC,
      J: () => NC,
      M: () => SC,
      O: () => PC,
      R: () => aC,
      V: () => fC,
      X: () => cC,
      _: () => JC,
      d: () => kC,
      e: () => GC,
      g: () => vC,
      j: () => IC,
      n: () => iC,
      r: () => yC,
      s: () => pC,
      v: () => nC,
      z: () => wC
    });
    const IC = {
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
      wC = "_vs2fs_location0";

    function cC(CC) {
      return CC.replace(`\nvec3 ${wC} = vec3(0);\n`, `\nout vec3 ${wC};\n`)
    }
    const gC = 0,
      yC = 4,
      kC = 6,
      GC = [0, 1, 2, 0, 2, 3],
      vC = 2048,
      pC = 4,
      nC = 256,
      MC = 64,
      NC = 268435456,
      iC = 65536,
      tC = /^#version [^\n]*\/\/ program (\S+)$/m;

    function JC(CC) {
      return null === CC.name ? `#${CC.id}` : `#${CC.id} ${CC.name}`
    }
    const fC = [],
      UC = new WeakMap,
      SC = new WeakMap,
      PC = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let WC = 1;
    const VC = new WeakMap;

    function aC(CC) {
      if (null === CC) return 0;
      let FC = VC.get(CC);
      return void 0 === FC && (FC = WC++, VC.set(CC, FC)), FC
    }
  },
  8451: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      e: () => cC,
      i: () => gC,
      k: () => yC
    });
    var IC = zC(8458);
    const wC = 20,
      cC = 24,
      gC = Reflect.apply;

    function yC(CC, FC, zC) {
      if (!CC) return;
      const wC = CC[FC];
      if ("function" === typeof wC) {
        const cC = zC(wC);
        CC[FC] = cC, (0, IC.l)(cC, wC)
      }
    }
  },
  8467: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(6700);

    function wC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, IC.g)();
      if (null === CC) return "backend: none picked (no renderer build)";
      const wC = CC.adapter ? `${CC.adapter.vendor}/${CC.adapter.architecture}` : "none",
        cC = null !== (FC = CC.featureLevel) && void 0 !== FC ? FC : CC.adapter ? "core" : "none",
        gC = null === zC ? "" : `, android_compat_webgpu_v1 ${zC}`;
      return `backend ${CC.backend}: reason ${CC.reason}, source ${CC.source}, adapter ${wC}, featureLevel ${cC}${gC}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);