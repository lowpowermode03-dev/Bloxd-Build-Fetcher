export const id = 67;
export const ids = [67];
export const modules = {
  8416: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU
    });
    var EU = aU(28),
      cU = aU(31),
      XU = aU(1705),
      dU = aU(2387);
    const HU = 3e4,
      sU = 1e3;

    function hU(UU, pU, aU) {
      let EU = 0;
      const cU = setInterval((() => {
        pU() && (EU += sU, EU >= UU && (clearInterval(cU), aU()))
      }), sU)
    }

    function DU() {
      return "visible" === document.visibilityState && "inGame" === EU.e.get("gameState") && (0, XU.C)()
    }

    function vU(UU, pU) {
      (0, dU.o)() || hU(HU, DU, (() => {
        pU().then((() => {
          UU(`saved for the player after ${HU/1e3} s of play`), (0, dU.v)(), cU.n.Ov("chat", {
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
  8411: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      installRenderDebug: () => Wa,
      renderDebugPlayable: () => la,
      startRenderDebug: () => qa,
      waitForDraw: () => Ra
    });
    var EU = aU(2437),
      cU = aU(8416),
      XU = aU(2387);
    const dU = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function HU(UU) {
      return 7 & UU
    }

    function sU(UU) {
      return UU >>> 11 & 1
    }

    function hU(UU) {
      return [1 + (UU >>> 18 & 63), 1 + (UU >>> 24 & 63)]
    }

    function DU(UU, pU, aU) {
      return pU + (1 === (22 >>> UU & 1) ? 4 - aU : aU) & 3
    }

    function vU(UU, pU, aU) {
      if (UU >>> 21 & 1) return 0;
      const EU = pU >>> 1 !== 1;
      return (EU ? aU >= 2 : 2 === pU) ? -(UU >>> 12 & 15) / 16 : EU ? (UU >>> 24 & 15) / 16 : 0
    }
    const AU = 9 / 16,
      nU = 7 / 16,
      MU = 9 / 16;

    function KU(UU, pU, aU, EU) {
      if (0 === (UU >>> 21 & 1)) return;
      const cU = UU >>> 25 & 15;
      if (0 !== cU) {
        const XU = 3 === (UU >>> 22 & 3),
          dU = XU ? (3 + 2 * (3 & cU)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & cU],
          HU = XU ? (5 + 2 * (cU >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][cU >>> 2],
          sU = (UU >>> 22 & 1 ? pU >>> 1 === 2 : 1 === (UU >>> 24 & 1)) ? 0 : 2;
        EU[sU] = aU[sU] + (EU[sU] > aU[sU] ? HU : dU)
      }
      if (UU >>> 22 & 1) EU[pU >>> 1] += 0 === (1 & pU) ? AU : -AU;
      else if (UU >>> 23 & 1) {
        const pU = UU >>> 24 & 1 ? 2 : 0;
        EU[pU] = aU[pU] + (EU[pU] > aU[pU] ? MU : nU)
      }
    }

    function VU(UU, pU) {
      const [aU, , EU] = UU, cU = HU(EU), XU = DU(cU, sU(EU), pU), dU = cU >>> 1, [AU, nU] = hU(aU), MU = 1 === XU || 2 === XU ? AU : 0, VU = XU >= 2 ? nU : 0, bU = [63 & aU, aU >>> 6 & 63, aU >>> 12 & 63], CU = [...bU];
      return CU[2 === dU ? 0 : 2] += MU, CU[1 === dU ? 0 : 1] += VU, CU[1] += vU(EU, cU, XU), KU(EU, cU, bU, CU), CU
    }

    function bU(UU) {
      const pU = Math.max(...hU(UU[0]));
      return 1 === pU ? "1" : pU <= 4 ? "2-4" : pU <= 16 ? "5-16" : "17-64"
    }
    const CU = 16;

    function rU(UU) {
      const pU = new Map;
      for (const EU of UU) {
        const UU = pU.get(EU.group);
        UU ? UU.push(EU) : pU.set(EU.group, [EU])
      }
      const aU = {
        vertices: UU.length,
        mismatches: 0,
        byDirection: new Array(8).fill(0),
        byDiagonal: [0, 0],
        byBand: {},
        translations: new Map,
        first: []
      };
      for (const [EU, cU] of pU) {
        const UU = new Map,
          pU = cU.map((pU => {
            const aU = VU(pU.record, pU.slot),
              EU = [pU.gpu[0] - aU[0], pU.gpu[1] - aU[1], pU.gpu[2] - aU[2]],
              cU = EU.map((UU => Math.round(64 * UU))).join(","),
              XU = UU.get(cU);
            return XU ? XU.count++ : UU.set(cU, {
              count: 1,
              offset: EU
            }), aU
          }));
        let XU = [0, 0, 0],
          dU = 0;
        for (const aU of UU.values()) aU.count > dU && (dU = aU.count, XU = aU.offset);
        aU.translations.set(EU, XU), cU.forEach(((UU, EU) => {
          var cU;
          const dU = [pU[EU][0] + XU[0], pU[EU][1] + XU[1], pU[EU][2] + XU[2]];
          if (dU.every(((pU, aU) => {
              return EU = UU.gpu[aU], cU = pU, Math.abs(EU - cU) <= Math.max(.001, 1e-6 * Math.abs(cU));
              var EU, cU
            }))) return;
          aU.mismatches++, aU.byDirection[HU(UU.record[2])]++, aU.byDiagonal[sU(UU.record[2])]++;
          const hU = bU(UU.record);
          aU.byBand[hU] = (null !== (cU = aU.byBand[hU]) && void 0 !== cU ? cU : 0) + 1, aU.first.length < CU && aU.first.push({
            ...UU,
            expected: dU
          })
        }))
      }
      return aU
    }

    function TU(UU) {
      let pU = 2166136261;
      for (let aU = 0; aU < UU.length; aU++) pU = Math.imul(pU ^ UU[aU], 16777619);
      return pU >>> 0
    }

    function fU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
      const EU = Math.min(UU.length, pU.length);
      let cU = Math.abs(UU.length - pU.length);
      const XU = [];
      for (let dU = 0; dU < EU; dU++) UU[dU] !== pU[dU] && (cU++, XU.length < aU && XU.push(dU));
      return {
        count: cU,
        offsets: XU
      }
    }

    function WU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const EU = Math.max(0, pU - aU),
        cU = Math.min(UU.length, pU + aU),
        XU = [];
      for (let dU = EU; dU < cU; dU++) {
        const aU = UU[dU].toString(16).padStart(2, "0");
        XU.push(dU === pU ? `[${aU}]` : aU)
      }
      return XU.join(" ")
    }
    var qU = aU(8419);
    class lU {
      constructor(UU, pU) {
        this.print = UU, this.now = pU, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.pA = [], this.dropped = 0
      }
      line(UU) {
        const pU = this.now();
        if (pU - this.second >= 1e3 && (this.second = pU, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(UU);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${UU} (the last line here: the rest go to bloxdDebug.save())` : UU)
      }
      keep(UU) {
        this.sections++, this.store(UU)
      }
      store(UU) {
        this.pA.push(`${new Date(Date.now()).toISOString()} ${UU}`), this.pA.length > 2e4 && (this.pA.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.pA].join("\n")
      }
    }
    let RU = null;

    function FU() {
      if (null === RU) {
        const UU = new lU((UU => {
          (0, XU.h)("render", UU)
        }), (() => performance.now()));
        (0, XU.g)("render", (() => UU.dump())), RU = UU
      }
      return RU
    }

    function PU(UU) {
      FU().line(UU)
    }

    function IU(UU) {
      FU().keep(UU)
    }

    function ZU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return UU.length <= pU ? UU : `${UU.slice(0,pU)}... (${UU.length-pU} more characters)`
    }

    function xU(UU) {
      const pU = [],
        aU = new Map,
        EU = Math.min(16, UU.getParameter(qU.h.MAX_VERTEX_ATTRIBS));
      for (let cU = 0; cU < EU; cU++) {
        if (!UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
        const EU = UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
          XU = UU.getVertexAttribOffset(cU, qU.h.VERTEX_ATTRIB_ARRAY_POINTER),
          dU = UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_STRIDE),
          HU = UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_SIZE),
          sU = UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_TYPE),
          hU = "VERTEX_ATTRIB_ARRAY_INTEGER" in UU && UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_INTEGER),
          DU = "VERTEX_ATTRIB_ARRAY_DIVISOR" in UU ? UU.getVertexAttrib(cU, qU.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
        aU.set(cU, {
          buffer: EU,
          offset: XU,
          stride: dU
        }), pU.push(`@${cU} buf#${(0,qU.I)(EU)} +${XU} stride ${dU} ${HU}x0x${sU.toString(16)}${hU?" int":""} div ${DU}`)
      }
      return {
        lines: pU,
        byLocation: aU
      }
    }

    function zU(UU, pU, aU) {
      const EU = pU.get(qU.b),
        cU = UU.getVertexAttrib(qU.b, qU.h.CURRENT_VERTEX_ATTRIB),
        XU = EU ? `+${EU.offset}` : cU ? Array.from(cU).slice(0, 3).join(",") : "?";
      let dU = aU.groups.get(XU);
      return void 0 === dU && (dU = aU.groups.size, aU.groups.set(XU, dU)), {
        group: dU,
        chunk: XU
      }
    }

    function BU(UU, pU, aU, EU, cU, XU) {
      const dU = qU.G.pendingCheck;
      if (null === dU) return;
      const HU = "undefined" !== typeof WebGL2RenderingContext && UU instanceof WebGL2RenderingContext,
        sU = {
          gl: UU,
          program: aU,
          call: EU,
          LA: cU,
          instances: XU,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (dU.draws.push(sU), HU) try {
        const EU = xU(UU);
        if (sU.attributes = EU.lines, "inst" === aU.terrain) {
          const {
            group: cU,
            chunk: HU
          } = zU(UU, EU.byLocation, dU);
          sU.group = cU, sU.chunk = HU;
          for (const UU of [qU.y, qU.j]) {
            var hU;
            const pU = null === (hU = EU.byLocation.get(UU)) || void 0 === hU ? void 0 : hU.buffer;
            pU && sU.pages.push({
              kind: "buf",
              buffer: pU
            })
          }
          yU(UU, pU, aU, EU.byLocation, XU, cU, dU)
        } else {
          const EU = kU(UU, pU, 16),
            XU = kU(UU, pU, 8);
          for (const UU of [EU, XU]) UU && sU.pages.push({
            kind: "tex",
            texture: UU
          });
          EU && gU(UU, pU, aU, EU, cU, dU)
        }
      } catch (DU) {
        PU(`decode probe failed on program ${(0,qU.Q)(aU)}: ${String(DU)}`)
      }
    }

    function uU(UU, pU, aU) {
      if (void 0 !== aU.probe) return aU.probe && LU(UU, pU, aU.probe), aU.probe;
      aU.probe = null, qU.G.inProbe = !0;
      try {
        aU.probe = YU(UU, aU)
      } finally {
        qU.G.inProbe = !1
      }
      return aU.probe && LU(UU, pU, aU.probe), aU.probe
    }

    function YU(UU, pU) {
      return NU(UU, (0, qU.N)(pU.vertex), pU.fragment, qU.r, `program ${(0,qU.Q)(pU)}'s twin`)
    }

    function NU(UU, pU, aU, EU, cU) {
      const XU = [UU.createShader(qU.h.VERTEX_SHADER), UU.createShader(qU.h.FRAGMENT_SHADER)],
        dU = UU.createProgram();
      if (!dU || !XU[0] || !XU[1]) return null;
      UU.shaderSource(XU[0], pU), UU.shaderSource(XU[1], aU);
      for (const sU of XU) UU.compileShader(sU), UU.attachShader(dU, sU);
      UU.transformFeedbackVaryings(dU, [EU], qU.h.INTERLEAVED_ATTRIBS), UU.linkProgram(dU);
      for (const sU of XU) UU.deleteShader(sU);
      var HU;
      return UU.getProgramParameter(dU, qU.h.LINK_STATUS) ? dU : (PU(`decode probe: ${cU} failed to link: ${ZU(null!==(HU=UU.getProgramInfoLog(dU))&&void 0!==HU?HU:"",300)}`), UU.deleteProgram(dU), null)
    }

    function LU(UU, pU, aU) {
      const EU = UU.getProgramParameter(pU, qU.h.ACTIVE_UNIFORM_BLOCKS);
      for (let HU = 0; HU < EU; HU++) {
        const EU = UU.getActiveUniformBlockName(pU, HU),
          cU = null === EU ? qU.h.INVALID_INDEX : UU.getUniformBlockIndex(aU, EU);
        cU !== qU.h.INVALID_INDEX && UU.uniformBlockBinding(aU, cU, UU.getActiveUniformBlockParameter(pU, HU, qU.h.UNIFORM_BLOCK_BINDING))
      }
      const cU = UU.getParameter(qU.h.CURRENT_PROGRAM);
      UU.useProgram(aU);
      const XU = UU.getProgramParameter(pU, qU.h.ACTIVE_UNIFORMS),
        dU = UU.getActiveUniforms(pU, [...Array(XU).keys()], qU.h.UNIFORM_BLOCK_INDEX);
      for (let HU = 0; HU < XU; HU++) {
        const EU = UU.getActiveUniform(pU, HU);
        if (!EU || -1 !== dU[HU]) continue;
        const cU = EU.name.replace(/\[0\]$/, "");
        for (let XU = 0; XU < EU.size; XU++) {
          const dU = EU.size > 1 ? `${cU}[${XU}]` : EU.name,
            HU = UU.getUniformLocation(pU, dU),
            sU = UU.getUniformLocation(aU, dU);
          HU && sU && GU(UU, sU, EU.type, UU.getUniform(pU, HU))
        }
      }
      UU.useProgram(cU)
    }

    function GU(UU, pU, aU, EU) {
      const cU = ArrayBuffer.isView(EU) ? Array.from(EU) : [Number(EU)];
      switch (aU) {
        case qU.h.FLOAT:
          return void UU.uniform1f(pU, cU[0]);
        case qU.h.FLOAT_VEC2:
          return void UU.uniform2fv(pU, cU);
        case qU.h.FLOAT_VEC3:
          return void UU.uniform3fv(pU, cU);
        case qU.h.FLOAT_VEC4:
          return void UU.uniform4fv(pU, cU);
        case qU.h.FLOAT_MAT3:
          return void UU.uniformMatrix3fv(pU, !1, cU);
        case qU.h.FLOAT_MAT4:
          return void UU.uniformMatrix4fv(pU, !1, cU);
        case qU.h.UNSIGNED_INT:
          return void UU.uniform1ui(pU, cU[0]);
        case qU.h.UNSIGNED_INT_VEC2:
          return void UU.uniform2uiv(pU, cU);
        case qU.h.UNSIGNED_INT_VEC3:
          return void UU.uniform3uiv(pU, cU);
        case qU.h.UNSIGNED_INT_VEC4:
          return void UU.uniform4uiv(pU, cU);
        case qU.h.INT_VEC2:
          return void UU.uniform2iv(pU, cU);
        case qU.h.INT_VEC3:
          return void UU.uniform3iv(pU, cU);
        case qU.h.INT_VEC4:
          return void UU.uniform4iv(pU, cU);
        default:
          UU.uniform1i(pU, cU[0])
      }
    }

    function SU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const XU = UU.getParameter(qU.h.CURRENT_PROGRAM),
        dU = UU.getParameter(qU.h.TRANSFORM_FEEDBACK_BINDING),
        HU = UU.getParameter(qU.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        sU = UU.getParameter(qU.h.COPY_READ_BUFFER_BINDING),
        hU = UU.isEnabled(qU.h.RASTERIZER_DISCARD),
        DU = UU.createTransformFeedback(),
        vU = UU.createBuffer();
      qU.G.inProbe = !0;
      try {
        const XU = UU.getError();
        XU !== qU.h.NO_ERROR && PU(`GL error 0x${XU.toString(16)} pending before the decode probe (the renderer's)`), UU.useProgram(pU), UU.bindTransformFeedback(qU.h.TRANSFORM_FEEDBACK, DU), UU.bindBuffer(qU.h.TRANSFORM_FEEDBACK_BUFFER, vU), UU.bufferData(qU.h.TRANSFORM_FEEDBACK_BUFFER, 12 * aU, qU.h.STREAM_READ), UU.bindBufferBase(qU.h.TRANSFORM_FEEDBACK_BUFFER, 0, vU), UU.enable(qU.h.RASTERIZER_DISCARD), UU.beginTransformFeedback(qU.h.POINTS), EU(), UU.endTransformFeedback(), UU.bindBufferBase(qU.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const dU = UU.getError();
        if (dU !== qU.h.NO_ERROR) return PU(`${cU}: GL error 0x${dU.toString(16)} on the feedback draw`), null;
        const HU = new Float32Array(3 * aU);
        return UU.bindBuffer(qU.h.COPY_READ_BUFFER, vU), UU.getBufferSubData(qU.h.COPY_READ_BUFFER, 0, HU), HU
      } finally {
        hU || UU.disable(qU.h.RASTERIZER_DISCARD), UU.bindTransformFeedback(qU.h.TRANSFORM_FEEDBACK, dU), UU.bindBuffer(qU.h.TRANSFORM_FEEDBACK_BUFFER, HU), UU.bindBuffer(qU.h.COPY_READ_BUFFER, sU), UU.deleteTransformFeedback(DU), UU.deleteBuffer(vU), UU.useProgram(XU), qU.G.inProbe = !1
      }
    }

    function iU(UU, pU, aU, EU) {
      const cU = UU.getParameter(qU.h.COPY_READ_BUFFER_BINDING),
        XU = new Uint8Array(EU);
      return UU.bindBuffer(qU.h.COPY_READ_BUFFER, pU), UU.getBufferSubData(qU.h.COPY_READ_BUFFER, aU, XU), UU.bindBuffer(qU.h.COPY_READ_BUFFER, cU), XU
    }
    const jU = `#version 300 es\nlayout(location = ${qU.y}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      eU = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      QU = new WeakMap;

    function tU(UU) {
      const pU = QU.get(UU);
      if (void 0 !== pU && (null === pU || UU.isProgram(pU))) return pU;
      qU.G.inProbe = !0;
      let aU = null;
      try {
        aU = NU(UU, jU, eU, "fed", "the record feed")
      } finally {
        qU.G.inProbe = !1
      }
      return QU.set(UU, aU), aU
    }

    function JU(UU, pU) {
      const aU = tU(UU),
        EU = aU ? SU(UU, aU, pU, (() => {
          UU.drawArraysInstanced(qU.h.POINTS, 0, 1, pU)
        }), "decode probe input (the record feed)") : null;
      return EU ? new Uint32Array(EU.buffer) : null
    }

    function yU(UU, pU, aU, EU, cU, XU, dU) {
      const HU = EU.get(qU.y),
        sU = dU.parts.get(XU);
      if (void 0 === sU && dU.parts.size >= qU.l) return;
      const hU = Math.min(cU, qU.t, qU.o - (null !== sU && void 0 !== sU ? sU : 0));
      if (null === HU || void 0 === HU || !HU.buffer || hU <= 0) return;
      const DU = uU(UU, pU, aU);
      if (!DU) return;
      const vU = HU.stride || 12,
        AU = iU(UU, HU.buffer, HU.offset, (hU - 1) * vU + 12),
        nU = new DataView(AU.buffer),
        MU = JU(UU, hU);
      MU || dU.fed.failed++;
      const KU = SU(UU, DU, 4 * hU, (() => {
        UU.drawArraysInstanced(qU.h.POINTS, 0, 4, hU)
      }));
      if (KU) {
        dU.parts.set(XU, (null !== sU && void 0 !== sU ? sU : 0) + hU);
        for (let UU = 0; UU < hU; UU++) {
          const pU = UU * vU,
            aU = [nU.getUint32(pU, !0), nU.getUint32(pU + 4, !0), nU.getUint32(pU + 8, !0)],
            EU = MU ? [MU[3 * UU], MU[3 * UU + 1], MU[3 * UU + 2]] : aU;
          MU && (dU.fed.records++, EU.some(((UU, pU) => UU !== aU[pU])) && (dU.fed.differing++, dU.fed.first.length < 8 && dU.fed.first.push(`part ${XU} instance ${UU}: fed ${EU.map(Up).join(" ")} buffer ${aU.map(Up).join(" ")}`)));
          for (let cU = 0; cU < 4; cU++) {
            const pU = 3 * (4 * UU + cU);
            dU.vertices.push({
              record: EU,
              slot: cU,
              group: XU,
              gpu: [KU[pU], KU[pU + 1], KU[pU + 2]]
            })
          }
        }
      }
    }

    function kU(UU, pU, aU) {
      const EU = UU.getProgramParameter(pU, qU.h.ACTIVE_UNIFORMS),
        cU = UU.getParameter(qU.h.ACTIVE_TEXTURE);
      try {
        for (let cU = 0; cU < EU; cU++) {
          const EU = UU.getActiveUniform(pU, cU);
          if ((null === EU || void 0 === EU ? void 0 : EU.type) !== qU.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const XU = UU.getUniformLocation(pU, EU.name),
            dU = XU ? UU.getUniform(pU, XU) : -1;
          if (dU < 0) continue;
          UU.activeTexture(qU.h.TEXTURE0 + dU);
          const HU = UU.getParameter(qU.h.TEXTURE_BINDING_2D);
          if (HU && qU.E.get(HU) === aU) return HU
        }
        return null
      } finally {
        UU.activeTexture(cU)
      }
    }

    function oU(UU, pU, aU, EU, cU) {
      const XU = new Uint32Array(4 * cU),
        dU = UU.getParameter(qU.h.READ_FRAMEBUFFER_BINDING),
        HU = UU.createFramebuffer();
      UU.bindFramebuffer(qU.h.READ_FRAMEBUFFER, HU), UU.framebufferTexture2D(qU.h.READ_FRAMEBUFFER, qU.h.COLOR_ATTACHMENT0, qU.h.TEXTURE_2D, pU, 0);
      try {
        let pU = 0;
        for (; pU < cU;) {
          const dU = EU + pU,
            HU = dU % aU,
            sU = Math.min(cU - pU, aU - HU);
          UU.readPixels(HU, Math.floor(dU / aU), sU, 1, qU.h.RGBA_INTEGER, qU.h.UNSIGNED_INT, XU.subarray(4 * pU, 4 * (pU + sU))), pU += sU
        }
      } finally {
        UU.bindFramebuffer(qU.h.READ_FRAMEBUFFER, dU), UU.deleteFramebuffer(HU)
      }
      return XU
    }

    function gU(UU, pU, aU, EU, cU, XU) {
      if (XU.parts.size >= qU.l) return;
      const dU = uU(UU, pU, aU);
      if (!dU) return;
      let HU = 6 * qU.o;
      const sU = [];
      for (const [nU, MU] of cU) {
        const UU = Math.min(MU, HU, Math.max(6, 6 * Math.floor(qU.o / cU.length)));
        UU > 0 && (sU.push([nU, UU]), HU -= UU)
      }
      const hU = sU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return UU + aU
        }), 0),
        DU = SU(UU, dU, hU, (() => {
          for (const [pU, aU] of sU) UU.drawArrays(qU.h.POINTS, pU, aU)
        }));
      if (!DU) return;
      let vU = 0;
      for (const [nU, MU] of sU) {
        const pU = Math.floor(nU / 6),
          aU = Math.floor((nU + MU - 1) / 6) - pU + 1,
          cU = oU(UU, EU, qU.f, pU, aU);
        for (let UU = nU; UU < nU + MU; UU++, vU++) {
          var AU;
          const aU = 4 * (Math.floor(UU / 6) - pU),
            EU = [cU[aU], cU[aU + 1], cU[aU + 2]];
          XU.parts.set(cU[aU + 3], (null !== (AU = XU.parts.get(cU[aU + 3])) && void 0 !== AU ? AU : 0) + (UU % 6 === 0 ? 1 : 0)), XU.vertices.push({
            record: EU,
            slot: qU.d[UU % 6],
            group: cU[aU + 3],
            gpu: [DU[3 * vU], DU[3 * vU + 1], DU[3 * vU + 2]]
          })
        }
      }
    }

    function mU(UU) {
      const pU = [],
        aU = new Map;
      for (const EU of UU)
        if ("undefined" !== typeof WebGL2RenderingContext && EU.gl instanceof WebGL2RenderingContext)
          for (const UU of EU.pages) aU.set("buf" === UU.kind ? UU.buffer : UU.texture, {
            page: UU,
            gl: EU.gl
          });
      for (const [EU, {
          page: cU,
          gl: XU
        }] of aU) {
        const UU = qU.U.get(EU);
        if (!UU) {
          pU.push(`${cU.kind}#${(0,qU.I)(EU)}: no CPU copy (${qU.G.uncopied} pages over the copy budget)`);
          continue
        }
        if ("buf" === cU.kind) {
          pU.push(wU(`buf#${UU.id}`, UU, iU(XU, cU.buffer, 0, UU.bytes.length)));
          continue
        }
        const aU = oU(XU, cU.texture, UU.width, 0, UU.width * UU.height),
          dU = 16 === UU.texelBytes ? new Uint8Array(aU.buffer) : new Uint8Array(new Uint16Array(aU).buffer);
        pU.push(wU(`tex#${UU.id} (${16===UU.texelBytes?"records":"light"})`, UU, dU))
      }
      for (const EU of pU) PU(`page readback ${EU}`)
    }

    function wU(UU, pU, aU) {
      let EU = 0,
        cU = 0;
      for (let sU = 0; sU < pU.bytes.length; sU += qU.i) {
        EU++;
        const UU = Math.min(sU + qU.i, pU.bytes.length);
        TU(pU.bytes.subarray(sU, UU)) !== TU(aU.subarray(sU, UU)) && cU++
      }
      const XU = `${UU} ${pU.bytes.length} B cpu ${TU(pU.bytes).toString(16)} gpu ${TU(aU).toString(16)}, ${cU}/${EU} blocks differ${pU.missed?`, ${pU.missed} GPU-side writes uncopied`:""}`;
      if (0 === cU) return XU;
      const {
        count: dU,
        offsets: HU
      } = fU(pU.bytes, aU);
      return IU([`${XU}: ${dU} bytes differ`, ...HU.map((UU => `  +${UU}: cpu ${WU(pU.bytes,UU)} | gpu ${WU(aU,UU)}`))].join("\n")), `${XU}: ${dU} bytes differ, first at ${HU.join(", ")} (context in the saved file)`
    }

    function OU(UU) {
      if (0 === UU.vertices.length) return void PU(`decode probe (${UU.reason}): no terrain draw probed (${UU.draws.length} seen)`);
      const pU = rU(UU.vertices),
        aU = pU.byDirection.map(((UU, pU) => UU ? `${dU[pU]} ${UU}` : "")).filter(Boolean).join(" "),
        EU = Object.entries(pU.byBand).map((UU => {
          let [pU, aU] = UU;
          return `${pU}: ${aU}`
        })).join(" ");
      if (PU(`decode probe (${UU.reason}): ${pU.mismatches}/${pU.vertices} vertices differ from the CPU decode over ${UU.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (pU.mismatches ? ` by direction [${aU}] diagonal [0: ${pU.byDiagonal[0]} 1: ${pU.byDiagonal[1]}] extent [${EU}]` : "")), UU.fed.records > 0 || UU.fed.failed > 0) {
        PU(`decode probe input: ${UU.fed.differing}/${UU.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (UU.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (UU.fed.failed ? `; the feed failed on ${UU.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const pU of UU.fed.first) PU(`  ${pU}`)
      }
      for (const cU of pU.first) {
        const [UU, pU, aU] = cU.record;
        PU(`  mismatch part ${cU.group} r0 ${UU.toString(16)} r1 ${pU.toString(16)} r2 ${aU.toString(16)} slot ${cU.slot} (${dU[HU(aU)]}): expected ${cU.expected.map(pp).join(",")} gpu ${cU.gpu.map(pp).join(",")}`)
      }
      IU(`decode probe translations: ${[...pU.translations].map((UU=>{let[pU,aU]=UU;return`${pU}: ${aU.map(pp).join(",")}`})).join("; ")}`)
    }

    function Up(UU) {
      return UU.toString(16)
    }

    function pp(UU) {
      return Number.isInteger(UU) ? String(UU) : UU.toFixed(3)
    }

    function ap(UU) {
      PU(`draw ranges (${UU.reason}): ${UU.terrainDraws} terrain draws in the frame, the first ${UU.draws.length} here`);
      for (const pU of UU.draws) {
        const UU = pU.LA.slice(0, 8).map((UU => {
            let [pU, aU] = UU;
            return `${pU}+${aU}`
          })).join(" "),
          aU = pU.LA.length > 8 ? ` (+${pU.LA.length-8} ranges)` : "";
        PU(`  ${(0,qU.Q)(pU.program)} ${pU.program.terrain} ${pU.call} ${UU}${aU} x${pU.instances}${pU.group>=0?` part ${pU.group} chunk ${pU.chunk}`:""} | ${pU.attributes.join(" | ")}`)
      }
    }

    function Ep(UU) {
      return null !== qU.G.pendingCheck ? Promise.resolve() : new Promise((pU => {
        let aU = !1;
        const EU = {
          reason: UU,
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
        qU.G.pendingCheck = EU;
        const cU = () => {
            qU.G.pendingCheck = null;
            try {
              ap(EU), OU(EU);
              EU.draws.some((UU => "undefined" !== typeof WebGL2RenderingContext && UU.gl instanceof WebGL2RenderingContext)) || 0 === EU.draws.length ? mU(EU.draws) : PU("page readback: none on WebGL1 (no buffer readback)")
            } catch (UU) {
              PU(`check failed: ${String(UU)}`)
            }
            pU()
          },
          XU = () => {
            if (EU.draws.length > 0 && !aU) return aU = !0, void setTimeout(cU, 0);
            aU || requestAnimationFrame(XU)
          };
        requestAnimationFrame(XU), setTimeout((() => {
          aU || (aU = !0, cU())
        }), 5e3)
      }))
    }
    var cp = aU(8425);
    let Xp = !1;
    const dp = new WeakMap,
      Hp = new WeakMap,
      sp = new WeakMap,
      hp = {
        gl: 0,
        lost: 0
      };
    let Dp = {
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
      vp = {
        buffer: 0,
        texture: 0
      },
      Ap = 0;

    function np() {
      const UU = Dp;
      return Dp = {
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
      }, UU
    }

    function Mp() {
      const UU = vp;
      return vp = {
        buffer: 0,
        texture: 0
      }, UU
    }

    function Kp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return new Uint8Array(UU, pU, aU || void 0);
      if (!ArrayBuffer.isView(UU)) return null;
      const EU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        cU = UU.byteOffset + pU * EU,
        XU = aU ? aU * EU : UU.byteLength - pU * EU;
      return new Uint8Array(UU.buffer, cU, Math.max(0, XU))
    }

    function Vp(UU) {
      switch (UU) {
        case qU.h.ARRAY_BUFFER:
          return qU.h.ARRAY_BUFFER_BINDING;
        case qU.h.ELEMENT_ARRAY_BUFFER:
          return qU.h.ELEMENT_ARRAY_BUFFER_BINDING;
        case qU.h.COPY_READ_BUFFER:
          return qU.h.COPY_READ_BUFFER_BINDING;
        case qU.h.COPY_WRITE_BUFFER:
          return qU.h.COPY_WRITE_BUFFER_BINDING;
        case qU.h.UNIFORM_BUFFER:
          return qU.h.UNIFORM_BUFFER_BINDING;
        case qU.h.PIXEL_UNPACK_BUFFER:
          return qU.h.PIXEL_UNPACK_BUFFER_BINDING;
        case qU.h.TRANSFORM_FEEDBACK_BUFFER:
          return qU.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
        default:
          return 0
      }
    }

    function bp(UU, pU) {
      const aU = Vp(pU);
      return aU ? UU.getParameter(aU) : null
    }

    function Cp(UU) {
      const pU = qU.U.get(UU);
      pU && (qU.G.shadowBytes -= pU.bytes.length, qU.U.delete(UU))
    }

    function rp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Cp(UU), qU.G.shadowBytes + pU > qU.C ? qU.G.uncopied++ : (qU.G.shadowBytes += pU, qU.U.set(UU, {
        id: (0, qU.I)(UU),
        bytes: new Uint8Array(pU),
        width: aU,
        height: EU,
        texelBytes: cU,
        missed: 0
      }))
    }

    function Tp(UU, pU) {
      for (const aU of ["deleteBuffer", "deleteTexture"])(0, cp.k)(UU, aU, (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return aU[0] && Cp(aU[0]), (0, cp.g)(UU, this, aU)
      }));
      (0, cp.k)(UU, "shaderSource", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return aU[0] && "string" === typeof aU[1] && dp.set(aU[0], aU[1]), (0, cp.g)(UU, this, aU)
      })), (0, cp.k)(UU, "attachShader", (UU => function() {
        for (var pU, aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
        const XU = EU[0],
          dU = null !== (pU = Hp.get(XU)) && void 0 !== pU ? pU : [];
        return dU.push(EU[1]), Hp.set(XU, dU), (0, cp.g)(UU, this, EU)
      })), (0, cp.k)(UU, "linkProgram", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        return qU.G.inProbe || Rp(this, aU[0]), cU
      })), (0, cp.k)(UU, "bufferData", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        if (!qU.G.inProbe) {
          const UU = bp(this, aU[0]);
          if (UU) {
            var XU, dU, HU;
            const pU = "number" === typeof aU[1] ? null : Kp(aU[1], null !== (XU = aU[3]) && void 0 !== XU ? XU : 0, null !== (dU = aU[4]) && void 0 !== dU ? dU : 0);
            var sU;
            if (rp(UU, "number" === typeof aU[1] ? aU[1] : null !== (HU = null === pU || void 0 === pU ? void 0 : pU.length) && void 0 !== HU ? HU : 0), pU) null === (sU = qU.U.get(UU)) || void 0 === sU || sU.bytes.set(pU)
          }
        }
        return cU
      })), (0, cp.k)(UU, "bufferSubData", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        if (!qU.G.inProbe) {
          var XU, dU;
          const UU = bp(this, aU[0]),
            pU = UU ? qU.U.get(UU) : void 0,
            EU = Kp(aU[2], null !== (XU = aU[3]) && void 0 !== XU ? XU : 0, null !== (dU = aU[4]) && void 0 !== dU ? dU : 0);
          if (pU && EU) {
            const UU = aU[1];
            pU.bytes.set(EU.subarray(0, Math.max(0, pU.bytes.length - UU)), UU), qp("buffer", pU, UU, EU.length)
          }
        }
        return cU
      })), pU && ((0, cp.k)(UU, "copyBufferSubData", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        if (!qU.G.inProbe) {
          const [UU, pU, EU, cU, XU] = aU, dU = bp(this, UU), HU = bp(this, pU), sU = dU ? qU.U.get(dU) : void 0, hU = HU ? qU.U.get(HU) : void 0;
          hU && (sU ? hU.bytes.set(sU.bytes.slice(EU, EU + XU), cU) : hU.missed++)
        }
        return cU
      })), (0, cp.k)(UU, "texStorage2D", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU),
          [, , XU, dU, HU] = aU;
        if (!qU.G.inProbe && (XU === qU.h.RGBA32UI || XU === qU.h.RGBA16UI)) {
          const UU = this.getParameter(qU.h.TEXTURE_BINDING_2D),
            pU = XU === qU.h.RGBA32UI ? 16 : 8;
          UU && (qU.E.set(UU, pU), rp(UU, dU * HU * pU, dU, HU, pU))
        }
        return cU
      })), (0, cp.k)(UU, "texSubImage2D", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        return !qU.G.inProbe && aU.length >= 9 && aU[0] === qU.h.TEXTURE_2D && 0 === aU[1] && Wp(this, aU), cU
      })), (0, cp.k)(UU, "copyTexSubImage2D", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = aU[0] === qU.h.TEXTURE_2D ? this.getParameter(qU.h.TEXTURE_BINDING_2D) : null,
          XU = cU ? qU.U.get(cU) : void 0;
        return XU && XU.missed++, (0, cp.g)(UU, this, aU)
      })));
      for (const aU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, cp.k)(UU, aU, (UU => function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        const XU = (0, cp.g)(UU, this, EU);
        return qU.G.inProbe || Pp(this, aU, EU), XU
      }));
      (0, cp.k)(UU, "getExtension", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        const cU = (0, cp.g)(UU, this, aU);
        return cU && "object" === typeof cU && fp(this, aU[0], cU), cU
      }))
    }

    function fp(UU, pU, aU) {
      const EU = {
        WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
        ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
      };
      if (pU in EU && !aU.bloxdRenderDebug) {
        aU.bloxdRenderDebug = !0;
        for (const cU of EU[pU]) {
          const pU = aU[cU];
          "function" === typeof pU && (aU[cU] = function() {
            for (var EU = arguments.length, XU = new Array(EU), dU = 0; dU < EU; dU++) XU[dU] = arguments[dU];
            const HU = (0, cp.g)(pU, aU, XU);
            return qU.G.inProbe || Pp(UU, cU, XU), HU
          })
        }
      }
    }

    function Wp(UU, pU) {
      var aU;
      const EU = UU.getParameter(qU.h.TEXTURE_BINDING_2D),
        cU = EU ? qU.U.get(EU) : void 0;
      if (!cU) return;
      const [, , XU, dU, HU, sU] = pU;
      let hU = Kp(pU[8], null !== (aU = pU[9]) && void 0 !== aU ? aU : 0);
      if (null === hU && "number" === typeof pU[8]) {
        const aU = bp(UU, qU.h.PIXEL_UNPACK_BUFFER),
          EU = aU ? qU.U.get(aU) : void 0;
        hU = EU ? EU.bytes.subarray(pU[8]) : null
      }
      if (null === hU) return void cU.missed++;
      const DU = UU.getParameter(qU.h.UNPACK_ROW_LENGTH) || HU,
        vU = UU.getParameter(qU.h.UNPACK_SKIP_ROWS),
        AU = UU.getParameter(qU.h.UNPACK_SKIP_PIXELS),
        nU = cU.texelBytes;
      for (let MU = 0; MU < sU; MU++) {
        const UU = ((vU + MU) * DU + AU) * nU,
          pU = ((dU + MU) * cU.width + XU) * nU;
        cU.bytes.set(hU.subarray(UU, UU + HU * nU), pU)
      }
      qp("texture", cU, (dU * cU.width + XU) * nU, HU * sU * nU)
    }

    function qp(UU, pU, aU, EU) {
      vp[UU] += EU, Ap < 32 && pU.bytes.length >= 1 << 20 && (Ap++, IU(`upload ${UU} #${pU.id} +${aU} ${EU} B`))
    }

    function lp(UU) {
      if (!UU.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(UU) || /in uvec3 _p2vs_location0\b/.test(UU) ? "inst" : "tex"
    }

    function Rp(UU, pU) {
      var aU, EU, cU;
      "undefined" !== typeof HTMLCanvasElement && UU.canvas instanceof HTMLCanvasElement && Np(UU.canvas), qU.G.context ??= UU;
      const XU = null !== (aU = Hp.get(pU)) && void 0 !== aU ? aU : [];
      let dU = "",
        HU = "";
      for (const DU of XU) {
        var sU;
        const UU = null !== (sU = dp.get(DU)) && void 0 !== sU ? sU : "";
        /\bgl_Position\b/.test(UU) ? dU = UU : HU = UU
      }
      const hU = {
        id: (0, qU.I)(pU),
        name: null !== (EU = null === (cU = qU.x.exec(dU)) || void 0 === cU ? void 0 : cU[1]) && void 0 !== EU ? EU : null,
        gl: UU,
        vertex: dU,
        fragment: HU,
        terrain: lp(dU),
        checked: !1,
        firstDraw: !1
      };
      if (sp.set(pU, hU), qU.J.push([pU, hU]), null !== hU.terrain) {
        const pU = XU.map((pU => {
          var aU;
          return null !== (aU = UU.getShaderInfoLog(pU)) && void 0 !== aU ? aU : ""
        })).filter((UU => "" !== UU.trim()));
        pU.length > 0 && IU(`program ${(0,qU.Q)(hU)} (${hU.terrain}) shader logs:\n${ZU(pU.join("\n"))}`)
      }
    }

    function Fp(UU, pU, aU) {
      var EU;
      if (aU.checked) return;
      aU.checked = !0;
      const cU = UU.getProgramParameter(pU, qU.h.LINK_STATUS),
        XU = (null !== (EU = UU.getProgramInfoLog(pU)) && void 0 !== EU ? EU : "").trim();
      var dU;
      null === aU.terrain && cU || (PU(`program ${(0,qU.Q)(aU)} ${null!==(dU=aU.terrain)&&void 0!==dU?dU:"other"} link ${cU?"ok":"FAILED"}${XU?`: ${ZU(XU,300)}`:""}`), XU && IU(`program ${(0,qU.Q)(aU)} link log:\n${ZU(XU)}`))
    }

    function Pp(UU, pU, aU) {
      var EU;
      const cU = UU.getParameter(qU.h.CURRENT_PROGRAM),
        XU = cU ? sp.get(cU) : void 0;
      if (!cU || !XU) return;
      const dU = null !== (EU = XU.terrain) && void 0 !== EU ? EU : "other",
        {
          LA: HU,
          instances: sU
        } = xp(pU, aU),
        hU = "inst" === XU.terrain ? sU : HU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return UU + aU
        }), 0) / 6;
      if (Dp[dU].draws++, Dp[dU].faces += hU, null === XU.terrain) return;
      if (qU.G.context = UU, !XU.firstDraw) {
        XU.firstDraw = !0, Fp(UU, cU, XU), Ip || (Ip = !0, PU(Zp(UU)));
        const aU = UU.getError();
        aU !== qU.h.NO_ERROR && hp.gl < cp.b && (hp.gl++, PU(`GL error 0x${aU.toString(16)} after program ${(0,qU.Q)(XU)}'s first terrain draw (${pU})`))
      }
      const DU = qU.G.pendingCheck;
      null !== DU && (DU.terrainDraws++, DU.draws.length < cp.c && BU(UU, cU, XU, pU, HU, sU))
    }
    let Ip = !1;

    function Zp(UU) {
      var pU;
      const aU = UU.getParameter(qU.h.DEPTH_FUNC);
      let EU = "default framebuffer";
      if ("DRAW_FRAMEBUFFER" in UU && UU.getParameter(qU.h.DRAW_FRAMEBUFFER_BINDING)) {
        const pU = UU;
        EU = pU.getFramebufferAttachmentParameter(qU.h.DRAW_FRAMEBUFFER, qU.h.DEPTH_ATTACHMENT, qU.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(pU.getFramebufferAttachmentParameter(qU.h.DRAW_FRAMEBUFFER,qU.h.DEPTH_ATTACHMENT,qU.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(pU.getFramebufferAttachmentParameter(qU.h.DRAW_FRAMEBUFFER,qU.h.DEPTH_ATTACHMENT,qU.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
      }
      const cU = UU.getParameter(qU.h.DEPTH_CLEAR_VALUE);
      return `depth ${null!==(pU={513:"less",514:"equal",515:"lequal",516:"greater",518:"gequal",519:"always"}[aU])&&void 0!==pU?pU:`
      0x $ {
        aU.toString(16)
      }
      `} clear ${cU}${516===aU||518===aU?" (reverse-Z)":""}, samples ${String(UU.getParameter(qU.h.SAMPLES))}, ${EU}`
    }

    function xp(UU, pU) {
      switch (UU) {
        case "drawArrays":
          return {
            LA: [
              [pU[1], pU[2]]
            ], instances: 1
          };
        case "drawArraysInstanced":
        case "drawArraysInstancedANGLE":
          return {
            LA: [
              [pU[1], pU[2]]
            ], instances: pU[3]
          };
        case "drawElements":
          return {
            LA: [
              [0, pU[1]]
            ], instances: 1
          };
        case "drawElementsInstanced":
        case "drawElementsInstancedANGLE":
          return {
            LA: [
              [0, pU[1]]
            ], instances: pU[4]
          };
        case "multiDrawArraysWEBGL": {
          const UU = pU[1],
            aU = pU[3],
            EU = pU[2],
            cU = pU[4],
            XU = [];
          for (let dU = 0; dU < pU[5]; dU++) XU.push([UU[EU + dU], aU[cU + dU]]);
          return {
            LA: XU,
            instances: 1
          }
        }
        default:
          return {
            LA: [], instances: 0
          }
      }
    }

    function zp() {
      if (!qU.G.context) return;
      let UU = 0,
        pU = 0;
      for (const [aU, EU] of qU.J) !EU.gl.isContextLost() && EU.gl.isProgram(aU) && (pU++, Fp(EU.gl, aU, EU), null !== EU.terrain && UU++);
      PU(`programs: ${pU} live of ${qU.J.length} linked, ${UU} packed terrain; CPU page copies ${Math.round(qU.G.shadowBytes/1048576)} MiB (${qU.G.uncopied} over budget)`)
    }

    function Bp(UU) {
      var pU;
      const aU = [],
        EU = UU.getExtension("WEBGL_debug_renderer_info"),
        cU = EU ? UU.getParameter(EU.UNMASKED_VENDOR_WEBGL) : "(masked)",
        XU = EU ? UU.getParameter(EU.UNMASKED_RENDERER_WEBGL) : "(masked)";
      aU.push(`GL ${String(UU.getParameter(UU.VERSION))} | ${String(UU.getParameter(UU.SHADING_LANGUAGE_VERSION))} | ${String(UU.getParameter(UU.VENDOR))} / ${String(UU.getParameter(UU.RENDERER))}`), aU.push(`GL unmasked ${cU} / ${XU}`);
      const dU = [
        ["MAX_TEXTURE_SIZE", UU.MAX_TEXTURE_SIZE],
        ["MAX_VERTEX_ATTRIBS", UU.MAX_VERTEX_ATTRIBS],
        ["MAX_VERTEX_UNIFORM_VECTORS", UU.MAX_VERTEX_UNIFORM_VECTORS],
        ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", UU.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
        ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", UU.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
        ["MAX_VARYING_VECTORS", UU.MAX_VARYING_VECTORS],
        ["MAX_RENDERBUFFER_SIZE", UU.MAX_RENDERBUFFER_SIZE]
      ];
      "MAX_UNIFORM_BLOCK_SIZE" in UU && dU.push(["MAX_UNIFORM_BLOCK_SIZE", UU.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", UU.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", UU.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", UU.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), aU.push(`GL limits ${dU.map((pU=>{let[aU,EU]=pU;return`${aU} ${String(UU.getParameter(EU))}`})).join(", ")}`);
      const HU = (pU, aU) => {
        const EU = UU.getShaderPrecisionFormat(pU, UU.HIGH_FLOAT),
          cU = UU.getShaderPrecisionFormat(pU, UU.HIGH_INT);
        return `${aU} highp float ${EU?`${EU.rangeMin}/${EU.rangeMax}/${EU.precision}`:"?"} int ${cU?`${cU.rangeMin}/${cU.rangeMax}/${cU.precision}`:"?"}`
      };
      aU.push(`GL precision ${HU(UU.VERTEX_SHADER,"VS")}, ${HU(UU.FRAGMENT_SHADER,"FS")}`);
      const sU = UU.getContextAttributes();
      return aU.push(`GL context ${JSON.stringify(sU)} drawingBuffer ${UU.drawingBufferWidth}x${UU.drawingBufferHeight}${"drawingBufferFormat"in UU?` format 0x${Number(UU.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in UU?` ${String(UU.drawingBufferColorSpace)}`:""}`), aU.push(`GL extensions ${(null!==(pU=UU.getSupportedExtensions())&&void 0!==pU?pU:[]).join(" ")}`), aU
    }
    const Yp = new WeakSet;

    function Np(UU) {
      if (!Yp.has(UU)) {
        Yp.add(UU);
        for (const pU of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) UU.addEventListener(pU, (UU => {
          hp.lost < cp.b && (hp.lost++, PU(`${pU}${"statusMessage"in UU?`: ${String(UU.statusMessage)}`:""}`))
        }))
      }
    }
    var Lp = aU(7771),
      Gp = aU(8433);
    const Sp = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let ip = !1;
    const jp = new WeakSet,
      ep = new WeakMap,
      Qp = new WeakMap,
      tp = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Jp = 0,
      yp = !1,
      kp = null,
      op = {
        draws: 0,
        faces: 0
      };

    function gp() {
      const UU = op;
      return op = {
        draws: 0,
        faces: 0
      }, UU
    }

    function mp(UU) {
      const pU = globalThis[UU];
      return null === pU || void 0 === pU ? void 0 : pU.prototype
    }

    function wp(UU) {
      return UU && "function" === typeof UU[Symbol.iterator] ? [...UU].sort().join(" ") : ""
    }

    function Op(UU, pU) {
      const aU = null !== UU && void 0 !== UU ? UU : {},
        EU = null !== pU && void 0 !== pU ? pU : Object.keys(Object.getPrototypeOf(aU)).concat(Object.keys(aU));
      return [...new Set(EU)].filter((UU => "number" === typeof aU[UU])).map((UU => `${UU} ${String(aU[UU])}`)).join(", ")
    }

    function Ua(UU) {
      var pU;
      const aU = null !== (pU = UU.info) && void 0 !== pU ? pU : {};
      PU(`WebGPU adapter ${["vendor","architecture","device","description"].map((UU=>{var pU;return`${UU} "${String(null!==(pU=aU[UU])&&void 0!==pU?pU:"")}"`})).join(" ")}${UU.isFallbackAdapter?" (fallback)":""}`), PU(`WebGPU adapter features ${wp(UU.features)}`), PU(`WebGPU adapter limits ${Op(UU.limits,Sp)}`), IU(`WebGPU adapter all limits ${Op(UU.limits,null)}`)
    }

    function pa(UU) {
      PU(`WebGPU device features ${wp(UU.features)}`), PU(`WebGPU device limits ${Op(UU.limits,Sp)}`);
      UU.addEventListener("uncapturederror", (UU => {
        if (tp.uncaptured < cp.b) {
          var pU, aU, EU;
          tp.uncaptured++;
          const cU = UU.error;
          PU(`WebGPU uncaptured ${null!==(pU=null===cU||void 0===cU||null===(aU=cU.constructor)||void 0===aU?void 0:aU.name)&&void 0!==pU?pU:"error"}: ${ZU(String(null!==(EU=null===cU||void 0===cU?void 0:cU.message)&&void 0!==EU?EU:""),600)}`)
        }
      }));
      const pU = UU.lost;
      null === pU || void 0 === pU || pU.then((UU => {
        var pU;
        PU(`WebGPU device lost (${String(UU.reason)}): ${ZU(String(null!==(pU=UU.message)&&void 0!==pU?pU:""),600)}`)
      }))
    }

    function aa(UU, pU) {
      const aU = pU.includes("decodeQuad");
      aU && jp.add(UU);
      const EU = UU.getCompilationInfo;
      null === EU || void 0 === EU || EU.call(UU).then((UU => {
        if (0 === UU.messages.length && !aU) return;
        const pU = {};
        for (const aU of UU.messages) {
          var EU;
          pU[String(aU.type)] = (null !== (EU = pU[String(aU.type)]) && void 0 !== EU ? EU : 0) + 1
        }
        const cU = UU.messages.map((UU => `${String(UU.type)} ${String(UU.lineNum)}:${String(UU.linePos)} ${String(UU.message)}`)).join("\n");
        tp.compile < cp.b && (tp.compile++, PU(`WebGPU ${aU?"terrain ":""}shader module compiled: ${JSON.stringify(pU)}${cU?` first: ${ZU(cU.split("\n")[0],300)}`:""}`)), cU && IU(`WebGPU shader module messages:\n${ZU(cU)}`)
      }))
    }

    function Ea(UU, pU) {
      var aU;
      const EU = null !== (aU = pU.vertex) && void 0 !== aU ? aU : {};
      if (EU.module && jp.has(EU.module)) {
        var cU;
        const aU = String(null !== (cU = EU.entryPoint) && void 0 !== cU ? cU : "");
        if (aU.startsWith("vs_packed") && ep.set(UU, aU), !yp) {
          var XU, dU, HU, sU, hU;
          yp = !0;
          const UU = null !== (XU = pU.depthStencil) && void 0 !== XU ? XU : {},
            EU = null !== (dU = pU.multisample) && void 0 !== dU ? dU : {},
            cU = String(null !== (HU = UU.depthCompare) && void 0 !== HU ? HU : "");
          PU(`WebGPU terrain pipeline ${aU}: depth ${String(null!==(sU=UU.format)&&void 0!==sU?sU:"none")} ${cU}${cU.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(hU=EU.count)&&void 0!==hU?hU:1)}`)
        }
      }
    }

    function ca(UU, pU) {
      var aU, EU, cU;
      if (tp.rejected >= cp.b) return;
      tp.rejected++;
      const {
        reason: XU,
        message: dU
      } = null !== pU && void 0 !== pU ? pU : {}, HU = String(null !== (aU = (null !== (EU = UU.vertex) && void 0 !== EU ? EU : {}).entryPoint) && void 0 !== aU ? aU : "");
      PU(`WebGPU pipeline "${String(null!==(cU=UU.label)&&void 0!==cU?cU:"")}" ${HU} rejected (${String(null!==XU&&void 0!==XU?XU:"no reason")}): ${ZU(String(null!==dU&&void 0!==dU?dU:pU),600)}`)
    }

    function Xa(UU) {
      (0, cp.k)(UU, "setPipeline", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return Qp.set(this, aU[0]), (0, cp.g)(UU, this, aU)
      }));
      for (const pU of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, cp.k)(UU, pU, (UU => function() {
        const aU = Qp.get(this),
          EU = aU ? ep.get(aU) : void 0;
        for (var cU = arguments.length, XU = new Array(cU), dU = 0; dU < cU; dU++) XU[dU] = arguments[dU];
        return void 0 !== EU && da(pU, EU, XU), (0, cp.g)(UU, this, XU)
      }))
    }

    function da(UU, pU, aU) {
      var EU;
      (op.draws++, "draw" === UU || "drawIndexed" === UU) && (op.faces += aU[0] * (null !== (EU = aU[1]) && void 0 !== EU ? EU : 1) / 6);
      if (null !== kp && kp.length < cp.c) {
        const EU = ("draw" === UU ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === UU ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((pU, EU) => {
          const cU = UU.endsWith("Indirect") ? aU[1] : aU[EU];
          return `${pU} ${String(null!==cU&&void 0!==cU?cU:"instances"===pU?1:0)}`
        }));
        kp.push(`  ${pU} ${UU} ${EU.join(" ")}`)
      }
    }

    function Ha(UU) {
      if (null !== kp) return Promise.resolve();
      const pU = [];
      return kp = pU, new Promise((aU => {
        setTimeout((() => {
          kp = null, PU(`WebGPU draw ranges (${UU}): ${pU.length} terrain draws recorded in a second (first ${cp.c}; bundles replay without new ones)`);
          for (const UU of pU) PU(UU);
          aU()
        }), 1e3)
      }))
    }

    function sa() {
      if (ip || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      ip = !0, (0, cp.k)(mp("GPU"), "requestAdapter", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return (0, cp.g)(UU, this, aU).then((UU => {
          var pU;
          UU ? Ua(UU) : PU(`WebGPU requestAdapter(${JSON.stringify(null!==(pU=aU[0])&&void 0!==pU?pU:{})}) gave none`);
          return UU
        }))
      })), (0, cp.k)(mp("GPUAdapter"), "requestDevice", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return (0, cp.g)(UU, this, aU).then((UU => (pa(UU), UU)), (UU => {
          throw PU(`WebGPU requestDevice failed: ${String(UU)}`), UU
        }))
      }));
      const UU = mp("GPUDevice");
      (0, cp.k)(UU, "createShaderModule", (UU => function() {
        for (var pU, aU, EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
        const dU = (0, cp.g)(UU, this, cU);
        return aa(dU, String(null !== (pU = (null !== (aU = cU[0]) && void 0 !== aU ? aU : {}).code) && void 0 !== pU ? pU : "")), dU
      })), (0, cp.k)(UU, "createRenderPipeline", (UU => function() {
        for (var pU, aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
        const XU = (0, cp.g)(UU, this, EU);
        return Ea(XU, null !== (pU = EU[0]) && void 0 !== pU ? pU : {}), XU
      })), (0, cp.k)(UU, "createRenderPipelineAsync", (UU => function() {
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        return (0, cp.g)(UU, this, aU).then((UU => {
          var pU;
          return Ea(UU, null !== (pU = aU[0]) && void 0 !== pU ? pU : {}), UU
        }), (UU => {
          var pU;
          throw ca(null !== (pU = aU[0]) && void 0 !== pU ? pU : {}, UU), UU
        }))
      })), (0, cp.k)(mp("GPUCanvasContext"), "configure", (UU => function() {
        for (var pU, aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
        const XU = null !== (pU = EU[0]) && void 0 !== pU ? pU : {};
        var dU, HU;
        Jp++ < 3 && PU(`WebGPU canvas ${String(XU.format)} ${String(null!==(dU=XU.colorSpace)&&void 0!==dU?dU:"srgb")} alpha ${String(null!==(HU=XU.alphaMode)&&void 0!==HU?HU:"opaque")}`);
        return (0, cp.g)(UU, this, EU)
      })), Xa(mp("GPURenderPassEncoder")), Xa(mp("GPURenderBundleEncoder"))
    }
    const ha = 1e4,
      Da = 6e4,
      va = 5e3,
      Aa = 3e3,
      na = 100;
    let Ma = null,
      Ka = !1,
      Va = {
        ...Lp.b
      },
      ba = !1,
      Ca = null,
      ra = 0,
      Ta = () => {};
    const fa = new Promise((UU => {
      Ta = UU
    }));

    function Wa() {
      var UU;
      Ka || (Ka = !0, Va = Object.assign(window.bloxdRenderDebug ??= {
        ...Lp.b
      }, {
        faceCull: "0" === (0, XU.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (UU = (0, XU.k)("adrenoProbe")) && void 0 !== UU ? UU : ""
      }), PU("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Xp || "undefined" === typeof window || (Xp = !0, "undefined" !== typeof WebGL2RenderingContext && Tp(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Tp(WebGLRenderingContext.prototype, !1)), sa(), (0, XU.c)("renderProbe", (() => {
        Ia("console")
      })), Fa(), setInterval(Ba, va))
    }

    function qa(UU) {
      var pU, aU;
      Wa(), Ma = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== pU ? pU : null;
      const EU = `, renderer param ${null!==(aU=(0,XU.k)("renderer"))&&void 0!==aU?aU:"none"}, faceCull ${"0"===Va.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Va.adrenoProbe||"none"}`;
      PU(`${(0,Gp.c)(UU)}${null===UU?"":EU}`)
    }

    function la() {
      const UU = performance.now(),
        pU = Ra(fa, ha, Da).then((pU => Ia(`${Math.round((performance.now()-UU)/1e3)} s after playable${pU?"":", no terrain drawn yet"}`)));
      (0, cU.d)(PU, (async () => {
        await pU, await Ca
      }))
    }
    async function Ra(UU, pU, aU) {
      const cU = (0, EU.b)(aU).then((() => !1));
      return await (0, EU.b)(pU), Promise.race([UU.then((() => !0)), cU])
    }

    function Fa() {
      requestAnimationFrame((() => {
        ra++, Fa()
      }))
    }

    function Pa() {
      var UU, pU, aU;
      if (ba) return;
      (ba = !0, PU(`renderer caps ${null!==(UU=Va.caps)&&void 0!==UU?UU:"(not noted)"}; terrain fetch ${null!==(pU=Va.fetch)&&void 0!==pU?pU:"(not noted)"}`), Va.adrenoProbe) && PU(`adrenoProbe ${Va.adrenoProbe} asked; in force (storage fetch only): ${null!==(aU=Va.probe)&&void 0!==aU?aU:"(not noted)"}`);
      const EU = qU.G.context;
      if (EU) {
        for (const UU of Bp(EU)) PU(UU);
        zp()
      }
    }

    function Ia(UU) {
      return Ca ??= Za(UU).catch((pU => {
        PU(`check (${UU}) failed: ${String(pU)}`)
      })).finally((() => {
        Ca = null
      })), Ca
    }
    async function Za(UU) {
      Pa(), "webgpu" === Ma ? (xa(), "1" === Va.slotCheck && PU("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Va.slotCheck = "1", await Ha(UU), await za()) : await Ep(UU), PU(`check (${UU}) done: bloxdDebug.save() downloads it all`)
    }

    function xa() {
      void 0 !== Va.slotCheck && "1" !== Va.slotCheck && (PU(Va.slotCheck), delete Va.slotCheck)
    }
    async function za() {
      await (0, Lp.f)(Va, "slotCheck", ["1"], Aa, na), "1" !== Va.slotCheck ? xa() : PU(`slot check: no answer in ${Aa} ms (only the storage fetch has one; a later answer logs on its own)`)
    }

    function Ba() {
      const UU = UU => ra ? (UU / ra).toFixed(1) : "0",
        pU = gp(),
        aU = np(),
        EU = Mp();
      xa(), ("webgpu" === Ma ? pU.draws : aU.inst.draws + aU.tex.draws) > 0 && Ta();
      const cU = "webgpu" === Ma ? [`terrain ${UU(pU.draws)} draws ${UU(pU.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((UU => aU[UU].draws > 0)).map((pU => `${pU} ${UU(aU[pU].draws)} draws ${UU(aU[pU].faces)} faces a frame`));
      PU(`${ra} frames: ${cU.join(", ")||"no draws"}; uploaded ${Math.round(EU.buffer/1024)} KiB to buffers, ${Math.round(EU.texture/1024)} KiB to data textures`), ra = 0
    }
  },
  8419: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => MU,
      E: () => TU,
      G: () => fU,
      I: () => lU,
      J: () => CU,
      N: () => XU,
      Q: () => bU,
      U: () => rU,
      b: () => sU,
      d: () => hU,
      f: () => DU,
      h: () => EU,
      i: () => KU,
      j: () => HU,
      l: () => vU,
      o: () => AU,
      r: () => cU,
      t: () => nU,
      x: () => VU,
      y: () => dU
    });
    const EU = {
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
      cU = "_vs2fs_location0";

    function XU(UU) {
      return UU.replace(`\nvec3 ${cU} = vec3(0);\n`, `\nout vec3 ${cU};\n`)
    }
    const dU = 0,
      HU = 4,
      sU = 6,
      hU = [0, 1, 2, 0, 2, 3],
      DU = 2048,
      vU = 4,
      AU = 256,
      nU = 64,
      MU = 268435456,
      KU = 65536,
      VU = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bU(UU) {
      return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
    }
    const CU = [],
      rU = new WeakMap,
      TU = new WeakMap,
      fU = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let WU = 1;
    const qU = new WeakMap;

    function lU(UU) {
      if (null === UU) return 0;
      let pU = qU.get(UU);
      return void 0 === pU && (pU = WU++, qU.set(UU, pU)), pU
    }
  },
  8425: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      c: () => XU,
      g: () => dU,
      k: () => HU
    });
    var EU = aU(8427);
    const cU = 20,
      XU = 24,
      dU = Reflect.apply;

    function HU(UU, pU, aU) {
      if (!UU) return;
      const cU = UU[pU];
      if ("function" === typeof cU) {
        const XU = aU(cU);
        UU[pU] = XU, (0, EU.n)(XU, cU)
      }
    }
  },
  8433: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = aU(6698);

    function cU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EU.f)();
      if (null === UU) return "backend: none picked (no renderer build)";
      const cU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none",
        XU = null !== (pU = UU.featureLevel) && void 0 !== pU ? pU : UU.adapter ? "core" : "none",
        dU = null === aU ? "" : `, android_compat_webgpu_v1 ${aU}`;
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${cU}, featureLevel ${XU}${dU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);