export const id = 75;
export const ids = [75];
export const modules = {
  7567: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => eF,
      F: () => ZF,
      H: () => JF,
      J: () => MF,
      N: () => wF,
      O: () => qF,
      R: () => vF,
      S: () => UF,
      V: () => bF,
      W: () => QF,
      c: () => uF,
      d: () => HF,
      e: () => NF,
      h: () => EF,
      l: () => GF,
      n: () => pF,
      p: () => rF,
      r: () => AF,
      v: () => VF,
      x: () => CF
    });
    const EF = {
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
      VF = "_vs2fs_location0";

    function UF(FF) {
      return FF.replace(`\nvec3 ${VF} = vec3(0);\n`, `\nout vec3 ${VF};\n`)
    }
    const ZF = 0,
      pF = 4,
      uF = 6,
      HF = [0, 1, 2, 0, 2, 3],
      NF = 2048,
      rF = 4,
      AF = 256,
      CF = 64,
      JF = 268435456,
      GF = 65536,
      eF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const vF = [],
      QF = new WeakMap,
      MF = new WeakMap,
      wF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let aF = 1;
    const RF = new WeakMap;

    function qF(FF) {
      if (null === FF) return 0;
      let LF = RF.get(FF);
      return void 0 === LF && (LF = aF++, RF.set(FF, LF)), LF
    }
  },
  7575: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      h: () => UF,
      j: () => ZF,
      l: () => pF
    });
    var EF = yF(7578);
    const VF = 20,
      UF = 24,
      ZF = Reflect.apply;

    function pF(FF, LF, yF) {
      if (!FF) return;
      const VF = FF[LF];
      if ("function" === typeof VF) {
        const UF = yF(VF);
        FF[LF] = UF, (0, EF.m)(UF, VF)
      }
    }
  },
  55380: (FF, LF, yF) => {
    yF.d(LF, {
      startStallDebug: () => aL
    });
    var EF = yF(7760),
      VF = yF(1669),
      UF = yF(6935),
      ZF = yF(7567),
      pF = yF(7575);
    const uF = 5121,
      HF = 5120,
      NF = 5125,
      rF = 5124,
      AF = 5126,
      CF = 32819,
      JF = 32820,
      GF = 33635,
      eF = 33640,
      bF = 35899,
      vF = 35902,
      QF = 34042,
      MF = 36269,
      wF = 33319,
      aF = 33320,
      RF = 6410,
      qF = 6407,
      gF = 36248,
      fF = 6408,
      tF = 36249,
      XF = new Map([
        [33321, 1],
        [33330, 1],
        [33329, 1],
        [33323, 2],
        [33336, 2],
        [32849, 3],
        [32856, 4],
        [35907, 4],
        [36220, 4],
        [36238, 4],
        [32857, 4],
        [35898, 4],
        [33325, 2],
        [33332, 2],
        [33327, 4],
        [33338, 4],
        [34842, 8],
        [36214, 8],
        [33326, 4],
        [33334, 4],
        [33333, 4],
        [33328, 8],
        [33340, 8],
        [34836, 16],
        [36208, 16],
        [33189, 2],
        [33190, 4],
        [36012, 4],
        [35056, 4],
        [36013, 8],
        [36168, 1]
      ]);

    function kF(FF, LF) {
      switch (LF) {
        case CF:
        case JF:
        case GF:
          return 2;
        case eF:
        case bF:
        case vF:
        case QF:
          return 4;
        case MF:
          return 8
      }
      return (LF === uF || LF === HF ? 1 : LF === AF || LF === NF || LF === rF ? 4 : 2) * function(FF) {
        switch (FF) {
          case wF:
          case aF:
          case RF:
            return 2;
          case qF:
          case gF:
            return 3;
          case fF:
          case tF:
            return 4;
          default:
            return 1
        }
      }(FF)
    }

    function PF(FF) {
      var LF;
      return null !== (LF = XF.get(FF)) && void 0 !== LF ? LF : 4
    }

    function nF(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        UF = 0;
      for (let ZF = 0; ZF < Math.max(1, LF); ZF++) UF += Math.max(1, yF >> ZF) * Math.max(1, EF >> ZF) * VF;
      return UF * PF(FF)
    }

    function IF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return FF.byteLength;
      if (!ArrayBuffer.isView(FF)) return 0;
      const EF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        VF = FF.byteLength / EF,
        UF = yF > 0 ? yF : VF - LF;
      return Math.max(0, UF) * EF
    }

    function DF(FF) {
      return "number" === typeof FF ? FF : 0
    }

    function WF(FF, LF, yF, EF, VF) {
      var UF, ZF, pF;
      const uF = function(FF) {
          var LF, yF, EF, VF, UF, ZF, pF, uF;
          if ("object" !== typeof FF || null === FF || ArrayBuffer.isView(FF)) return null;
          const HF = null !== (LF = null === (yF = FF.constructor) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : "image",
            NF = FF,
            rF = null !== (EF = null !== (VF = null !== (UF = NF.naturalWidth) && void 0 !== UF ? UF : NF.videoWidth) && void 0 !== VF ? VF : NF.displayWidth) && void 0 !== EF ? EF : NF.width,
            AF = null !== (ZF = null !== (pF = null !== (uF = NF.naturalHeight) && void 0 !== uF ? uF : NF.videoHeight) && void 0 !== pF ? pF : NF.displayHeight) && void 0 !== ZF ? ZF : NF.height;
          return "number" !== typeof rF || "number" !== typeof AF ? null : {
            kind: HF,
            width: rF,
            height: AF
          }
        }(FF),
        HF = "number" === typeof EF ? EF : null !== (UF = null === uF || void 0 === uF ? void 0 : uF.width) && void 0 !== UF ? UF : 0,
        NF = "number" === typeof VF ? VF : null !== (ZF = null === uF || void 0 === uF ? void 0 : uF.height) && void 0 !== ZF ? ZF : 0;
      return {
        bytes: HF * NF * kF(DF(LF), DF(yF)),
        alloc: 0,
        w: HF,
        h: NF,
        kind: null !== (pF = null === uF || void 0 === uF ? void 0 : uF.kind) && void 0 !== pF ? pF : "image"
      }
    }

    function KF(FF, LF, yF, EF, VF, UF) {
      const ZF = DF(LF),
        pF = DF(yF),
        uF = ZF * pF * Math.max(1, DF(EF)) * kF(DF(VF), DF(UF));
      return null === FF || void 0 === FF ? {
        bytes: 0,
        alloc: uF,
        w: ZF,
        h: pF,
        kind: ""
      } : "number" === typeof FF ? {
        bytes: uF,
        alloc: 0,
        w: ZF,
        h: pF,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(FF) ? {
        bytes: uF,
        alloc: 0,
        w: ZF,
        h: pF,
        kind: ""
      } : WF(FF, VF, UF, ZF, pF)
    }

    function cF(FF, LF, yF) {
      return {
        bytes: "number" === typeof FF ? FF : IF(FF),
        alloc: 0,
        w: DF(LF),
        h: DF(yF),
        kind: "compressed"
      }
    }

    function mF(FF, LF, yF, EF) {
      return {
        bytes: IF(FF, DF(yF), DF(EF)),
        alloc: LF,
        w: null,
        h: null,
        kind: ""
      }
    }
    class hF {
      constructor(FF, LF) {
        this.cols = FF, this.max = LF, this.rows = [], this.dropped = 0
      }
      push(FF) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(FF), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function zF(FF, LF) {
      return FF.indexOf(LF)
    }

    function BF(FF) {
      return Math.round(10 * FF) / 10
    }
    const oF = 5e3,
      sF = ["at", "tag", "er", "w", "h", "bytes", "callMs"],
      SF = ["at", "key", "pipe"],
      lF = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      OF = zF(lF, "read"),
      jF = zF(lF, "statusMs"),
      YF = zF(lF, "drawnBefore"),
      xF = zF(lF, "firstDrawAt");
    class TF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = FF, this.frame = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, this.pass = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, this.ups = new hF(sF, oF), this.pipes = new hF(SF, oF), this.links = new hF(lF, oF), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(FF) {
        return null === this.main || FF === this.main
      }
      takeFrame() {
        const FF = this.frame;
        return this.frame = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, FF
      }
      resetPass() {
        this.pass = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }
      }
      install(FF) {
        const LF = (LF, yF) => {
          iF(FF, LF, ((FF, LF, EF) => (this.counted(FF) && yF(FF, LF), (0, pF.j)(EF, FF, LF))))
        };
        iF(FF, "fenceSync", ((FF, LF, yF) => (this.main = FF, (0, pF.j)(yF, FF, LF))));
        for (const yF of ["createTexture", "createBuffer"]) iF(FF, yF, ((FF, LF, yF) => {
          var EF;
          const VF = (0, pF.j)(yF, FF, LF),
            UF = null === (EF = window.bloxdRenderDebug) || void 0 === EF ? void 0 : EF.stallLabel;
          return null !== VF && "object" === typeof VF && UF && (this.labels.set(VF, UF), this.labelled++), VF
        }));
        LF("activeTexture", ((FF, LF) => {
          let [yF] = LF;
          this.unit = yF - ZF.h.TEXTURE0
        })), LF("bindTexture", ((FF, LF) => {
          let [yF, EF] = LF;
          this.frame.binds++, this.textures.set(65536 * this.unit + yF, EF)
        }));
        for (const yF of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) LF(yF, ((FF, LF) => {
          this.frame.binds++;
          const EF = "bindBuffer" === yF ? LF[1] : LF[2];
          LF[0] === ZF.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = EF : this.elements.set(this.vao, EF) : this.buffers.set(LF[0], EF)
        }));
        LF("bindVertexArray", ((FF, LF) => {
          let [yF] = LF;
          this.frame.binds++, this.vao = null !== yF && void 0 !== yF ? yF : null
        })), LF("bindSampler", (() => {
          this.frame.binds++
        })), LF("useProgram", ((FF, LF) => {
          let [yF] = LF;
          this.frame.binds++, this.program = null !== yF && void 0 !== yF ? yF : null
        })), LF("bindFramebuffer", ((FF, LF) => {
          let [yF, EF] = LF;
          if (this.frame.binds++, yF !== ZF.h.FRAMEBUFFER && yF !== ZF.h.DRAW_FRAMEBUFFER) return;
          const VF = null !== EF && void 0 !== EF ? EF : null;
          var UF;
          VF !== this.drawTarget && (null === (UF = this.onTargetSwitch) || void 0 === UF || UF.call(this, FF));
          this.drawTarget = VF
        }));
        for (const yF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) LF(yF, (() => {
          this.draw()
        }));
        for (const yF of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) LF(yF, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        LF("flush", (() => {
          this.frame.flushes++
        }));
        for (const yF of ["readPixels", "getBufferSubData"]) LF(yF, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(LF), this.installUploads(FF), this.installLinks(FF, LF), iF(FF, "getExtension", ((FF, LF, yF) => {
          const EF = (0, pF.j)(yF, FF, LF);
          return "WEBGL_multi_draw" === LF[0] && null !== EF && "object" === typeof EF && this.wrapMultiDraw(FF, EF), EF
        }))
      }
      draw() {
        var FF, LF;
        this.frame.draws++, this.pass.draws++;
        const yF = this.program;
        if (null === yF || this.drawn.has(yF)) return;
        this.drawn.add(yF), this.frame.newPipes++, this.pass.newPipes++;
        const EF = BF(this.now()),
          VF = this.programs.get(yF);
        null !== VF && void 0 !== VF && VF.link && null === VF.link[xF] && (VF.link[xF] = EF), this.pipes.push([EF, null !== (FF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== FF ? FF : "?", null !== (LF = null === VF || void 0 === VF ? void 0 : VF.id) && void 0 !== LF ? LF : 0])
      }
      wrapMultiDraw(FF, LF) {
        var yF = this;
        const EF = LF;
        if (!EF.bloxdStall) {
          EF.bloxdStall = !0;
          for (const VF of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const UF = EF[VF];
            "function" === typeof UF && (EF[VF] = function() {
              yF.counted(FF) && yF.draw();
              for (var EF = arguments.length, VF = new Array(EF), ZF = 0; ZF < EF; ZF++) VF[ZF] = arguments[ZF];
              return (0, pF.j)(UF, LF, VF)
            })
          }
        }
      }
      installAllocations(FF) {
        FF("texStorage2D", ((FF, LF) => {
          const [, yF, EF, VF, UF] = LF;
          this.frame.allocBytes += nF(EF, yF, VF, UF)
        })), FF("texStorage3D", ((FF, LF) => {
          const [, yF, EF, VF, UF, ZF] = LF;
          this.frame.allocBytes += nF(EF, yF, VF, UF, ZF)
        })), FF("renderbufferStorage", ((FF, LF) => {
          const [, yF, EF, VF] = LF;
          this.frame.allocBytes += EF * VF * PF(yF)
        })), FF("renderbufferStorageMultisample", ((FF, LF) => {
          const [, yF, EF, VF, UF] = LF;
          this.frame.allocBytes += Math.max(1, yF) * VF * UF * PF(EF)
        }))
      }
      installUploads(FF) {
        const LF = (LF, yF) => {
          iF(FF, LF, ((FF, EF, VF) => {
            if (!this.counted(FF)) return (0, pF.j)(VF, FF, EF);
            const UF = this.now(),
              ZF = (0, pF.j)(VF, FF, EF);
            return this.uploaded(LF, EF, yF(EF), UF, this.now() - UF), ZF
          }))
        };
        LF("texImage2D", (FF => 6 === FF.length ? WF(FF[5], FF[3], FF[4]) : KF(FF[8], FF[3], FF[4], 1, FF[6], FF[7]))), LF("texSubImage2D", (FF => 7 === FF.length ? WF(FF[6], FF[4], FF[5]) : KF(FF[8], FF[4], FF[5], 1, FF[6], FF[7]))), LF("texImage3D", (FF => KF(FF[9], FF[3], FF[4], FF[5], FF[7], FF[8]))), LF("texSubImage3D", (FF => KF(FF[10], FF[5], FF[6], FF[7], FF[8], FF[9]))), LF("compressedTexImage2D", (FF => cF(FF[6], FF[3], FF[4]))), LF("compressedTexSubImage2D", (FF => cF(FF[7], FF[4], FF[5]))), LF("bufferData", (FF => "number" === typeof FF[1] ? mF(0, FF[1]) : mF(FF[1], 0, FF[3], FF[4]))), LF("bufferSubData", (FF => mF(FF[2], 0, FF[3], FF[4])))
      }
      uploaded(FF, LF, yF, EF, VF) {
        if (this.frame.allocBytes += yF.alloc, 0 !== yF.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += yF.bytes, this.pass.upBytes += yF.bytes, yF.bytes >= 65536 || VF >= 10) {
            const UF = this.tagOf(FF, LF[0]);
            this.ups.push([BF(EF), UF, yF.kind ? `${FF}:${yF.kind}` : FF, yF.w, yF.h, yF.bytes, BF(VF)])
          }
          var UF;
          if (yF.bytes >= 1048576) null === (UF = this.onBigUpload) || void 0 === UF || UF.call(this)
        }
      }
      tagOf(FF, LF) {
        let yF;
        if (FF.startsWith("buffer")) yF = LF !== ZF.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(LF) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const FF = LF > ZF.h.TEXTURE_CUBE_MAP && LF <= ZF.h.TEXTURE_CUBE_MAP + 7 ? ZF.h.TEXTURE_CUBE_MAP : LF;
          yF = this.textures.get(65536 * this.unit + FF)
        }
        return yF && this.labels.get(yF) || "?"
      }
      installLinks(FF, LF) {
        LF("shaderSource", ((FF, LF) => {
          let [yF, EF] = LF;
          "string" === typeof EF && this.sources.set(yF, EF)
        })), LF("attachShader", ((FF, LF) => {
          var yF;
          let [EF, VF] = LF;
          const UF = null !== (yF = this.attached.get(EF)) && void 0 !== yF ? yF : [];
          UF.push(VF), this.attached.set(EF, UF)
        })), LF("linkProgram", ((FF, LF) => {
          var yF;
          let [EF] = LF;
          const VF = null !== (yF = this.programs.get(EF)) && void 0 !== yF ? yF : {
            id: this.nextProgram++,
            name: this.nameOf(EF),
            link: null
          };
          this.programs.set(EF, VF), VF.link && null === VF.link[OF] && this.linksPending--, VF.link = [VF.id, VF.name, BF(this.now()), null, null, 0, null], this.linksPending++, this.links.push(VF.link)
        })), iF(FF, "getProgramParameter", ((FF, LF, yF) => {
          var EF;
          const VF = LF[1] === ZF.h.LINK_STATUS && this.counted(FF) ? this.programs.get(LF[0]) : void 0;
          if (null !== (null === VF || void 0 === VF || null === (EF = VF.link) || void 0 === EF ? void 0 : EF[OF])) return (0, pF.j)(yF, FF, LF);
          const UF = this.now(),
            uF = (0, pF.j)(yF, FF, LF),
            HF = this.now(),
            NF = VF.link;
          return NF[OF] = BF(HF), NF[jF] = BF(HF - UF), NF[YF] = null === NF[xF] ? 0 : 1, this.linksPending--, uF
        }))
      }
      nameOf(FF) {
        for (const VF of null !== (LF = this.attached.get(FF)) && void 0 !== LF ? LF : []) {
          var LF, yF, EF;
          const FF = null === (yF = ZF.B.exec(null !== (EF = this.sources.get(VF)) && void 0 !== EF ? EF : "")) || void 0 === yF ? void 0 : yF[1];
          if (FF) return FF
        }
        return "?"
      }
    }

    function iF(FF, LF, yF) {
      (0, pF.l)(FF, LF, (FF => function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        return yF(this, EF, FF)
      }))
    }
    const dF = 37143;
    class FL {
      constructor(FF) {
        this.fenceSync = FF, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(FF, LF, yF) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const EF = this.fenceSync(FF);
        return null === EF ? (this.skipped++, !1) : (this.pending.push({
          gl: FF,
          sync: EF,
          row: LF,
          doneCol: yF
        }), !0)
      }
      poll(FF, LF) {
        if (0 === this.pending.length) return;
        this.polls++;
        const yF = null === LF || FF - LF > 8;
        let EF = 0;
        for (const VF of this.pending) {
          if (VF.gl.isContextLost()) {
            EF++;
            continue
          }
          const LF = VF.gl.getSyncParameter(VF.sync, 37140);
          if (37144 === LF) break;
          37145 === LF ? (VF.row[VF.doneCol] = BF(FF), VF.row[VF.doneCol + 1] = yF ? 1 : 0, yF && this.lateDone++, VF.gl.deleteSync(VF.sync), EF++) : (VF.row[VF.doneCol + 1] = -1, EF++)
        }
        this.pending.splice(0, EF)
      }
      dropAll() {
        for (const FF of this.pending) FF.gl.isContextLost() || FF.gl.deleteSync(FF.sync);
        this.pending.length = 0
      }
    }

    function LL(FF) {
      return LF => {
        Reflect.apply(FF, LF, [])
      }
    }
    const yL = ["due", "ran", "n"];
    class EL {
      constructor(FF, LF) {
        this.clock = FF, this.rM = LF, this.rows = new hF(yL, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Kr = () => {
          const FF = this.clock.now();
          this.keep(this.due, FF);
          const LF = this.lastRan;
          this.lastRan = FF, this.rM(FF, LF), FF >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(FF) {
        this.stopAtMs = FF, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(FF) {
        this.stopAtMs = FF
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Kr, 4)
      }
      keep(FF, LF) {
        const yF = LF - FF <= 2;
        if (yF && null !== this.run) return this.run[1] = BF(LF), void this.run[2]++;
        const EF = [BF(FF), BF(LF), 1];
        this.run = this.rows.push(EF) && yF ? EF : null
      }
    }
    var VL = yF(1697);
    const UL = 40,
      ZL = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      pL = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class uL extends hF {
      constructor() {
        super(ZL, 6e3), this.scriptCols = pL, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function HL(FF) {
      const LF = String(null !== FF && void 0 !== FF ? FF : ""),
        yF = LF.search(/[?#]/);
      return (yF < 0 ? LF : LF.slice(0, yF)).slice(0, 300)
    }

    function NL(FF) {
      const LF = String(null !== FF && void 0 !== FF ? FF : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(LF) ? HL(LF) : LF).slice(0, 200)
    }

    function rL(FF) {
      return "number" === typeof FF ? BF(FF) : null
    }

    function AL() {
      const FF = new uL;
      return FF.supported = null !== (0, VL.c)("long-animation-frame", (LF => {
        FF.push(function(FF) {
          const LF = Array.from(FF.scripts);
          return [rL(FF.startTime), rL(FF.duration), rL(FF.blockingDuration), rL(FF.renderStart), rL(FF.styleAndLayoutStart), Math.max(0, LF.length - UL), LF.slice(0, UL).map((FF => {
            var LF, yF, EF, VF;
            return [String(null !== (LF = FF.name) && void 0 !== LF ? LF : "").slice(0, 80), NL(FF.invoker), String(null !== (yF = FF.invokerType) && void 0 !== yF ? yF : ""), HL(FF.sourceURL), String(null !== (EF = FF.sourceFunctionName) && void 0 !== EF ? EF : "").slice(0, 120), null !== (VF = FF.sourceCharPosition) && void 0 !== VF ? VF : null, rL(FF.startTime), rL(FF.executionStart), rL(FF.duration), rL(FF.forcedStyleAndLayoutDuration), rL(FF.pauseDuration)]
          }))]
        }(LF))
      })), FF
    }
    const CL = 12e4,
      JL = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      GL = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      eL = zF(JL, "sub"),
      bL = zF(JL, "done"),
      vL = zF(GL, "f"),
      QL = zF(GL, "done");
    class ML {
      constructor(FF, LF, yF, EF, VF) {
        this.gl = FF, this.clock = yF, this.options = VF, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Kr = (FF, LF) => {
          this.fences.poll(FF, LF), null !== this.until && FF >= this.until && this.endCapture()
        }, this.targetSwitch = FF => {
          if (null === this.until || FF !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const LF = this.gl.pass;
          if (LF.draws + LF.clears + LF.upBytes === 0 || FF.isContextLost()) return;
          const yF = [null, this.segsThisFrame.length, BF(this.clock.now()), null, null, LF.draws, LF.newPipes, LF.upBytes];
          this.fences.put(FF, yF, QL) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(yF), this.record.segs.push(yF))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new FL(LF), this.heartbeat = new EL(yF, this.Kr), FF.onTargetSwitch = this.targetSwitch, FF.onBigUpload = this.bigUpload;
        const UF = this.fences;
        this.record = {
          version: 1,
          segFences: VF.segFences,
          get labelled() {
            return FF.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new hF(JL, 12e3),
          segs: new hF(GL, 4e4),
          ups: FF.ups,
          pipes: FF.pipes,
          links: FF.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return UF.polls
            },
            get lateN() {
              return UF.lateDone
            },
            get skipped() {
              return UF.skipped
            }
          },
          loaf: EF
        }
      }
      joined() {
        const FF = this.clock.now();
        this.record.joined.push(BF(FF)), this.setUntil(FF + CL), this.heartbeat.start(FF + CL)
      }
      view() {
        const FF = this.clock.now();
        this.record.view = BF(FF), this.framesSinceView = 0, null !== this.until && (this.setUntil(FF + 25e3), this.heartbeat.stopAt(FF + 25e3))
      }
      frame(FF, LF) {
        const yF = this.gl.takeFrame(),
          VF = this.gl.main,
          UF = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const ZF = FF.headerWord(EF.M.FrameIndex);
        for (const EF of UF) EF[vL] = ZF;
        if (null === this.until) return void this.gl.resetPass();
        const pF = FF.headerWord(EF.M.Pacing) & EF.cb.AheadMask,
          uF = [ZF, BF(LF), null, null, null, yF.draws, yF.binds, yF.newPipes, yF.upCalls];
        uF.push(yF.upBytes, yF.allocBytes, yF.readbacks, this.gl.linksPending, pF);
        if ((yF.draws + yF.clears + yF.upCalls + yF.binds > 0 || this.uploadOwed) && null !== VF && !VF.isContextLost()) {
          const FF = BF(this.clock.now());
          this.fences.put(VF, uF, bL) && (uF[eL] = FF, this.lastFenced = uF, yF.flushes > 0 && this.options.flush(VF))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(uF)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(FF) {
        this.until = FF, this.record.until = BF(FF)
      }
      watched() {
        if (null === this.watchedNow) {
          const FF = null !== this.framesSinceView && this.framesSinceView < 300,
            LF = this.lastFenced,
            yF = null === LF || void 0 === LF ? void 0 : LF[eL],
            EF = null !== LF && null === LF[bL] && "number" === typeof yF && this.clock.now() - yF >= 100;
          this.watchedNow = FF || EF
        }
        return this.watchedNow
      }
    }
    let wL = null;

    function aL() {
      if (null !== wL) return wL;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, UF.g)().stallLabels = "1";
      const FF = WebGL2RenderingContext.prototype,
        LF = (yF = FF.fenceSync, FF => Reflect.apply(yF, FF, [dF, 0]));
      var yF;
      const EF = {
          flush: LL(FF.flush),
          segFences: "0" !== (0, VF.k)("stallSegs")
        },
        ZF = new TF;
      ZF.install(FF);
      const pF = {
        now: () => performance.now(),
        setTimeout: (FF, LF) => window.setTimeout(FF, LF),
        clearTimeout: FF => {
          window.clearTimeout(FF)
        }
      };
      return wL = new ML(ZF, LF, pF, AL(), EF), window.bloxdStall = wL.record, wL
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);