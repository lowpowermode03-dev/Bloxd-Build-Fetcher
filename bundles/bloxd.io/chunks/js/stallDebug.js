export const id = 75;
export const ids = [75];
export const modules = {
  7465: (II, LI, eI) => {
    eI.d(LI, {
      C: () => HI,
      G: () => JI,
      H: () => KI,
      L: () => vI,
      N: () => zI,
      Q: () => dI,
      S: () => mI,
      V: () => hI,
      W: () => aI,
      _: () => BI,
      b: () => fI,
      cb: () => pI,
      e: () => GI,
      h: () => uI,
      l: () => AI,
      o: () => cI,
      p: () => SI,
      r: () => yI,
      u: () => TI,
      y: () => XI
    });
    const AI = {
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
      XI = "_vs2fs_location0";

    function aI(II) {
      return II.replace(`\nvec3 ${XI} = vec3(0);\n`, `\nout vec3 ${XI};\n`)
    }
    const KI = 0,
      SI = 4,
      fI = 6,
      GI = [0, 1, 2, 0, 2, 3],
      uI = 2048,
      yI = 4,
      TI = 256,
      HI = 64,
      vI = 268435456,
      cI = 65536,
      JI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function BI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const hI = [],
      pI = new WeakMap,
      zI = new WeakMap,
      dI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let CI = 1;
    const wI = new WeakMap;

    function mI(II) {
      if (null === II) return 0;
      let LI = wI.get(II);
      return void 0 === LI && (LI = CI++, wI.set(II, LI)), LI
    }
  },
  7472: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => aI,
      m: () => KI,
      p: () => SI
    });
    var AI = eI(7475);
    const XI = 20,
      aI = 24,
      KI = Reflect.apply;

    function SI(II, LI, eI) {
      if (!II) return;
      const XI = II[LI];
      if ("function" === typeof XI) {
        const aI = eI(XI);
        II[LI] = aI, (0, AI.k)(aI, XI)
      }
    }
  },
  55471: (II, LI, eI) => {
    eI.d(LI, {
      startStallDebug: () => CL
    });
    var AI = eI(7679),
      XI = eI(1615),
      aI = eI(6790),
      KI = eI(7465),
      SI = eI(7472);
    const fI = 5121,
      GI = 5120,
      uI = 5125,
      yI = 5124,
      TI = 5126,
      HI = 32819,
      vI = 32820,
      cI = 33635,
      JI = 33640,
      BI = 35899,
      hI = 35902,
      pI = 34042,
      zI = 36269,
      dI = 33319,
      CI = 33320,
      wI = 6410,
      mI = 6407,
      UI = 36248,
      sI = 6408,
      WI = 36249,
      FI = new Map([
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

    function lI(II, LI) {
      switch (LI) {
        case HI:
        case vI:
        case cI:
          return 2;
        case JI:
        case BI:
        case hI:
        case pI:
          return 4;
        case zI:
          return 8
      }
      return (LI === fI || LI === GI ? 1 : LI === TI || LI === uI || LI === yI ? 4 : 2) * function(II) {
        switch (II) {
          case dI:
          case CI:
          case wI:
            return 2;
          case mI:
          case UI:
            return 3;
          case sI:
          case WI:
            return 4;
          default:
            return 1
        }
      }(II)
    }

    function nI(II) {
      var LI;
      return null !== (LI = FI.get(II)) && void 0 !== LI ? LI : 4
    }

    function DI(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        aI = 0;
      for (let KI = 0; KI < Math.max(1, LI); KI++) aI += Math.max(1, eI >> KI) * Math.max(1, AI >> KI) * XI;
      return aI * nI(II)
    }

    function OI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return II.byteLength;
      if (!ArrayBuffer.isView(II)) return 0;
      const AI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        XI = II.byteLength / AI,
        aI = eI > 0 ? eI : XI - LI;
      return Math.max(0, aI) * AI
    }

    function MI(II) {
      return "number" === typeof II ? II : 0
    }

    function NI(II, LI, eI, AI, XI) {
      var aI, KI, SI;
      const fI = function(II) {
          var LI, eI, AI, XI, aI, KI, SI, fI;
          if ("object" !== typeof II || null === II || ArrayBuffer.isView(II)) return null;
          const GI = null !== (LI = null === (eI = II.constructor) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : "image",
            uI = II,
            yI = null !== (AI = null !== (XI = null !== (aI = uI.naturalWidth) && void 0 !== aI ? aI : uI.videoWidth) && void 0 !== XI ? XI : uI.displayWidth) && void 0 !== AI ? AI : uI.width,
            TI = null !== (KI = null !== (SI = null !== (fI = uI.naturalHeight) && void 0 !== fI ? fI : uI.videoHeight) && void 0 !== SI ? SI : uI.displayHeight) && void 0 !== KI ? KI : uI.height;
          return "number" !== typeof yI || "number" !== typeof TI ? null : {
            kind: GI,
            width: yI,
            height: TI
          }
        }(II),
        GI = "number" === typeof AI ? AI : null !== (aI = null === fI || void 0 === fI ? void 0 : fI.width) && void 0 !== aI ? aI : 0,
        uI = "number" === typeof XI ? XI : null !== (KI = null === fI || void 0 === fI ? void 0 : fI.height) && void 0 !== KI ? KI : 0;
      return {
        bytes: GI * uI * lI(MI(LI), MI(eI)),
        alloc: 0,
        w: GI,
        h: uI,
        kind: null !== (SI = null === fI || void 0 === fI ? void 0 : fI.kind) && void 0 !== SI ? SI : "image"
      }
    }

    function ZI(II, LI, eI, AI, XI, aI) {
      const KI = MI(LI),
        SI = MI(eI),
        fI = KI * SI * Math.max(1, MI(AI)) * lI(MI(XI), MI(aI));
      return null === II || void 0 === II ? {
        bytes: 0,
        alloc: fI,
        w: KI,
        h: SI,
        kind: ""
      } : "number" === typeof II ? {
        bytes: fI,
        alloc: 0,
        w: KI,
        h: SI,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(II) ? {
        bytes: fI,
        alloc: 0,
        w: KI,
        h: SI,
        kind: ""
      } : NI(II, XI, aI, KI, SI)
    }

    function jI(II, LI, eI) {
      return {
        bytes: "number" === typeof II ? II : OI(II),
        alloc: 0,
        w: MI(LI),
        h: MI(eI),
        kind: "compressed"
      }
    }

    function QI(II, LI, eI, AI) {
      return {
        bytes: OI(II, MI(eI), MI(AI)),
        alloc: LI,
        w: null,
        h: null,
        kind: ""
      }
    }
    class iI {
      constructor(II, LI) {
        this.cols = II, this.max = LI, this.rows = [], this.dropped = 0
      }
      push(II) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(II), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function VI(II, LI) {
      return II.indexOf(LI)
    }

    function EI(II) {
      return Math.round(10 * II) / 10
    }
    const xI = 5e3,
      YI = ["at", "tag", "ly", "w", "h", "bytes", "callMs"],
      rI = ["at", "key", "pipe"],
      RI = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      qI = VI(RI, "read"),
      tI = VI(RI, "statusMs"),
      gI = VI(RI, "drawnBefore"),
      PI = VI(RI, "firstDrawAt");
    class bI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = II, this.frame = {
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
        }, this.ups = new iI(YI, xI), this.pipes = new iI(rI, xI), this.links = new iI(RI, xI), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(II) {
        return null === this.main || II === this.main
      }
      takeFrame() {
        const II = this.frame;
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
        }, II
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
      install(II) {
        const LI = (LI, eI) => {
          kI(II, LI, ((II, LI, AI) => (this.counted(II) && eI(II, LI), (0, SI.m)(AI, II, LI))))
        };
        kI(II, "fenceSync", ((II, LI, eI) => (this.main = II, (0, SI.m)(eI, II, LI))));
        for (const eI of ["createTexture", "createBuffer"]) kI(II, eI, ((II, LI, eI) => {
          var AI;
          const XI = (0, SI.m)(eI, II, LI),
            aI = null === (AI = window.bloxdRenderDebug) || void 0 === AI ? void 0 : AI.stallLabel;
          return null !== XI && "object" === typeof XI && aI && (this.labels.set(XI, aI), this.labelled++), XI
        }));
        LI("activeTexture", ((II, LI) => {
          let [eI] = LI;
          this.unit = eI - KI.l.TEXTURE0
        })), LI("bindTexture", ((II, LI) => {
          let [eI, AI] = LI;
          this.frame.binds++, this.textures.set(65536 * this.unit + eI, AI)
        }));
        for (const eI of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) LI(eI, ((II, LI) => {
          this.frame.binds++;
          const AI = "bindBuffer" === eI ? LI[1] : LI[2];
          LI[0] === KI.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = AI : this.elements.set(this.vao, AI) : this.buffers.set(LI[0], AI)
        }));
        LI("bindVertexArray", ((II, LI) => {
          let [eI] = LI;
          this.frame.binds++, this.vao = null !== eI && void 0 !== eI ? eI : null
        })), LI("bindSampler", (() => {
          this.frame.binds++
        })), LI("useProgram", ((II, LI) => {
          let [eI] = LI;
          this.frame.binds++, this.program = null !== eI && void 0 !== eI ? eI : null
        })), LI("bindFramebuffer", ((II, LI) => {
          let [eI, AI] = LI;
          if (this.frame.binds++, eI !== KI.l.FRAMEBUFFER && eI !== KI.l.DRAW_FRAMEBUFFER) return;
          const XI = null !== AI && void 0 !== AI ? AI : null;
          var aI;
          XI !== this.drawTarget && (null === (aI = this.onTargetSwitch) || void 0 === aI || aI.call(this, II));
          this.drawTarget = XI
        }));
        for (const eI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) LI(eI, (() => {
          this.draw()
        }));
        for (const eI of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) LI(eI, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        LI("flush", (() => {
          this.frame.flushes++
        }));
        for (const eI of ["readPixels", "getBufferSubData"]) LI(eI, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(LI), this.installUploads(II), this.installLinks(II, LI), kI(II, "getExtension", ((II, LI, eI) => {
          const AI = (0, SI.m)(eI, II, LI);
          return "WEBGL_multi_draw" === LI[0] && null !== AI && "object" === typeof AI && this.wrapMultiDraw(II, AI), AI
        }))
      }
      draw() {
        var II, LI;
        this.frame.draws++, this.pass.draws++;
        const eI = this.program;
        if (null === eI || this.drawn.has(eI)) return;
        this.drawn.add(eI), this.frame.newPipes++, this.pass.newPipes++;
        const AI = EI(this.now()),
          XI = this.programs.get(eI);
        null !== XI && void 0 !== XI && XI.link && null === XI.link[PI] && (XI.link[PI] = AI), this.pipes.push([AI, null !== (II = null === XI || void 0 === XI ? void 0 : XI.name) && void 0 !== II ? II : "?", null !== (LI = null === XI || void 0 === XI ? void 0 : XI.id) && void 0 !== LI ? LI : 0])
      }
      wrapMultiDraw(II, LI) {
        var eI = this;
        const AI = LI;
        if (!AI.bloxdStall) {
          AI.bloxdStall = !0;
          for (const XI of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const aI = AI[XI];
            "function" === typeof aI && (AI[XI] = function() {
              eI.counted(II) && eI.draw();
              for (var AI = arguments.length, XI = new Array(AI), KI = 0; KI < AI; KI++) XI[KI] = arguments[KI];
              return (0, SI.m)(aI, LI, XI)
            })
          }
        }
      }
      installAllocations(II) {
        II("texStorage2D", ((II, LI) => {
          const [, eI, AI, XI, aI] = LI;
          this.frame.allocBytes += DI(AI, eI, XI, aI)
        })), II("texStorage3D", ((II, LI) => {
          const [, eI, AI, XI, aI, KI] = LI;
          this.frame.allocBytes += DI(AI, eI, XI, aI, KI)
        })), II("renderbufferStorage", ((II, LI) => {
          const [, eI, AI, XI] = LI;
          this.frame.allocBytes += AI * XI * nI(eI)
        })), II("renderbufferStorageMultisample", ((II, LI) => {
          const [, eI, AI, XI, aI] = LI;
          this.frame.allocBytes += Math.max(1, eI) * XI * aI * nI(AI)
        }))
      }
      installUploads(II) {
        const LI = (LI, eI) => {
          kI(II, LI, ((II, AI, XI) => {
            if (!this.counted(II)) return (0, SI.m)(XI, II, AI);
            const aI = this.now(),
              KI = (0, SI.m)(XI, II, AI);
            return this.uploaded(LI, AI, eI(AI), aI, this.now() - aI), KI
          }))
        };
        LI("texImage2D", (II => 6 === II.length ? NI(II[5], II[3], II[4]) : ZI(II[8], II[3], II[4], 1, II[6], II[7]))), LI("texSubImage2D", (II => 7 === II.length ? NI(II[6], II[4], II[5]) : ZI(II[8], II[4], II[5], 1, II[6], II[7]))), LI("texImage3D", (II => ZI(II[9], II[3], II[4], II[5], II[7], II[8]))), LI("texSubImage3D", (II => ZI(II[10], II[5], II[6], II[7], II[8], II[9]))), LI("compressedTexImage2D", (II => jI(II[6], II[3], II[4]))), LI("compressedTexSubImage2D", (II => jI(II[7], II[4], II[5]))), LI("bufferData", (II => "number" === typeof II[1] ? QI(0, II[1]) : QI(II[1], 0, II[3], II[4]))), LI("bufferSubData", (II => QI(II[2], 0, II[3], II[4])))
      }
      uploaded(II, LI, eI, AI, XI) {
        if (this.frame.allocBytes += eI.alloc, 0 !== eI.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += eI.bytes, this.pass.upBytes += eI.bytes, eI.bytes >= 65536 || XI >= 10) {
            const aI = this.tagOf(II, LI[0]);
            this.ups.push([EI(AI), aI, eI.kind ? `${II}:${eI.kind}` : II, eI.w, eI.h, eI.bytes, EI(XI)])
          }
          var aI;
          if (eI.bytes >= 1048576) null === (aI = this.onBigUpload) || void 0 === aI || aI.call(this)
        }
      }
      tagOf(II, LI) {
        let eI;
        if (II.startsWith("buffer")) eI = LI !== KI.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(LI) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const II = LI > KI.l.TEXTURE_CUBE_MAP && LI <= KI.l.TEXTURE_CUBE_MAP + 7 ? KI.l.TEXTURE_CUBE_MAP : LI;
          eI = this.textures.get(65536 * this.unit + II)
        }
        return eI && this.labels.get(eI) || "?"
      }
      installLinks(II, LI) {
        LI("shaderSource", ((II, LI) => {
          let [eI, AI] = LI;
          "string" === typeof AI && this.sources.set(eI, AI)
        })), LI("attachShader", ((II, LI) => {
          var eI;
          let [AI, XI] = LI;
          const aI = null !== (eI = this.attached.get(AI)) && void 0 !== eI ? eI : [];
          aI.push(XI), this.attached.set(AI, aI)
        })), LI("linkProgram", ((II, LI) => {
          var eI;
          let [AI] = LI;
          const XI = null !== (eI = this.programs.get(AI)) && void 0 !== eI ? eI : {
            id: this.nextProgram++,
            name: this.nameOf(AI),
            link: null
          };
          this.programs.set(AI, XI), XI.link && null === XI.link[qI] && this.linksPending--, XI.link = [XI.id, XI.name, EI(this.now()), null, null, 0, null], this.linksPending++, this.links.push(XI.link)
        })), kI(II, "getProgramParameter", ((II, LI, eI) => {
          var AI;
          const XI = LI[1] === KI.l.LINK_STATUS && this.counted(II) ? this.programs.get(LI[0]) : void 0;
          if (null !== (null === XI || void 0 === XI || null === (AI = XI.link) || void 0 === AI ? void 0 : AI[qI])) return (0, SI.m)(eI, II, LI);
          const aI = this.now(),
            fI = (0, SI.m)(eI, II, LI),
            GI = this.now(),
            uI = XI.link;
          return uI[qI] = EI(GI), uI[tI] = EI(GI - aI), uI[gI] = null === uI[PI] ? 0 : 1, this.linksPending--, fI
        }))
      }
      nameOf(II) {
        for (const XI of null !== (LI = this.attached.get(II)) && void 0 !== LI ? LI : []) {
          var LI, eI, AI;
          const II = null === (eI = KI.G.exec(null !== (AI = this.sources.get(XI)) && void 0 !== AI ? AI : "")) || void 0 === eI ? void 0 : eI[1];
          if (II) return II
        }
        return "?"
      }
    }

    function kI(II, LI, eI) {
      (0, SI.p)(II, LI, (II => function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        return eI(this, AI, II)
      }))
    }
    const oI = 37143;
    class IL {
      constructor(II) {
        this.fenceSync = II, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(II, LI, eI) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const AI = this.fenceSync(II);
        return null === AI ? (this.skipped++, !1) : (this.pending.push({
          gl: II,
          sync: AI,
          row: LI,
          doneCol: eI
        }), !0)
      }
      poll(II, LI) {
        if (0 === this.pending.length) return;
        this.polls++;
        const eI = null === LI || II - LI > 8;
        let AI = 0;
        for (const XI of this.pending) {
          if (XI.gl.isContextLost()) {
            AI++;
            continue
          }
          const LI = XI.gl.getSyncParameter(XI.sync, 37140);
          if (37144 === LI) break;
          37145 === LI ? (XI.row[XI.doneCol] = EI(II), XI.row[XI.doneCol + 1] = eI ? 1 : 0, eI && this.lateDone++, XI.gl.deleteSync(XI.sync), AI++) : (XI.row[XI.doneCol + 1] = -1, AI++)
        }
        this.pending.splice(0, AI)
      }
      dropAll() {
        for (const II of this.pending) II.gl.isContextLost() || II.gl.deleteSync(II.sync);
        this.pending.length = 0
      }
    }

    function LL(II) {
      return LI => {
        Reflect.apply(II, LI, [])
      }
    }
    const eL = ["due", "ran", "n"];
    class AL {
      constructor(II, LI) {
        this.clock = II, this.eC = LI, this.rows = new iI(eL, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.gy = () => {
          const II = this.clock.now();
          this.keep(this.due, II);
          const LI = this.lastRan;
          this.lastRan = II, this.eC(II, LI), II >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(II) {
        this.stopAtMs = II, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(II) {
        this.stopAtMs = II
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.gy, 4)
      }
      keep(II, LI) {
        const eI = LI - II <= 2;
        if (eI && null !== this.run) return this.run[1] = EI(LI), void this.run[2]++;
        const AI = [EI(II), EI(LI), 1];
        this.run = this.rows.push(AI) && eI ? AI : null
      }
    }
    var XL = eI(1636);
    const aL = 40,
      KL = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      SL = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class fL extends iI {
      constructor() {
        super(KL, 6e3), this.scriptCols = SL, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function GL(II) {
      const LI = String(null !== II && void 0 !== II ? II : ""),
        eI = LI.search(/[?#]/);
      return (eI < 0 ? LI : LI.slice(0, eI)).slice(0, 300)
    }

    function uL(II) {
      const LI = String(null !== II && void 0 !== II ? II : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(LI) ? GL(LI) : LI).slice(0, 200)
    }

    function yL(II) {
      return "number" === typeof II ? EI(II) : null
    }

    function TL() {
      const II = new fL;
      return II.supported = null !== (0, XL.b)("long-animation-frame", (LI => {
        II.push(function(II) {
          const LI = Array.from(II.scripts);
          return [yL(II.startTime), yL(II.duration), yL(II.blockingDuration), yL(II.renderStart), yL(II.styleAndLayoutStart), Math.max(0, LI.length - aL), LI.slice(0, aL).map((II => {
            var LI, eI, AI, XI;
            return [String(null !== (LI = II.name) && void 0 !== LI ? LI : "").slice(0, 80), uL(II.invoker), String(null !== (eI = II.invokerType) && void 0 !== eI ? eI : ""), GL(II.sourceURL), String(null !== (AI = II.sourceFunctionName) && void 0 !== AI ? AI : "").slice(0, 120), null !== (XI = II.sourceCharPosition) && void 0 !== XI ? XI : null, yL(II.startTime), yL(II.executionStart), yL(II.duration), yL(II.forcedStyleAndLayoutDuration), yL(II.pauseDuration)]
          }))]
        }(LI))
      })), II
    }
    const HL = 12e4,
      vL = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      cL = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      JL = VI(vL, "sub"),
      BL = VI(vL, "done"),
      hL = VI(cL, "f"),
      pL = VI(cL, "done");
    class zL {
      constructor(II, LI, eI, AI, XI) {
        this.gl = II, this.clock = eI, this.options = XI, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.gy = (II, LI) => {
          this.fences.poll(II, LI), null !== this.until && II >= this.until && this.endCapture()
        }, this.targetSwitch = II => {
          if (null === this.until || II !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const LI = this.gl.pass;
          if (LI.draws + LI.clears + LI.upBytes === 0 || II.isContextLost()) return;
          const eI = [null, this.segsThisFrame.length, EI(this.clock.now()), null, null, LI.draws, LI.newPipes, LI.upBytes];
          this.fences.put(II, eI, pL) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(eI), this.record.segs.push(eI))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new IL(LI), this.heartbeat = new AL(eI, this.gy), II.onTargetSwitch = this.targetSwitch, II.onBigUpload = this.bigUpload;
        const aI = this.fences;
        this.record = {
          version: 1,
          segFences: XI.segFences,
          get labelled() {
            return II.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new iI(vL, 12e3),
          segs: new iI(cL, 4e4),
          ups: II.ups,
          pipes: II.pipes,
          links: II.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return aI.polls
            },
            get lateN() {
              return aI.lateDone
            },
            get skipped() {
              return aI.skipped
            }
          },
          loaf: AI
        }
      }
      joined() {
        const II = this.clock.now();
        this.record.joined.push(EI(II)), this.setUntil(II + HL), this.heartbeat.start(II + HL)
      }
      view() {
        const II = this.clock.now();
        this.record.view = EI(II), this.framesSinceView = 0, null !== this.until && (this.setUntil(II + 25e3), this.heartbeat.stopAt(II + 25e3))
      }
      frame(II, LI) {
        const eI = this.gl.takeFrame(),
          XI = this.gl.main,
          aI = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const KI = II.headerWord(AI.R.FrameIndex);
        for (const AI of aI) AI[hL] = KI;
        if (null === this.until) return void this.gl.resetPass();
        const SI = II.headerWord(AI.R.Pacing) & AI.jb.AheadMask,
          fI = [KI, EI(LI), null, null, null, eI.draws, eI.binds, eI.newPipes, eI.upCalls];
        fI.push(eI.upBytes, eI.allocBytes, eI.readbacks, this.gl.linksPending, SI);
        if ((eI.draws + eI.clears + eI.upCalls + eI.binds > 0 || this.uploadOwed) && null !== XI && !XI.isContextLost()) {
          const II = EI(this.clock.now());
          this.fences.put(XI, fI, BL) && (fI[JL] = II, this.lastFenced = fI, eI.flushes > 0 && this.options.flush(XI))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(fI)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(II) {
        this.until = II, this.record.until = EI(II)
      }
      watched() {
        if (null === this.watchedNow) {
          const II = null !== this.framesSinceView && this.framesSinceView < 300,
            LI = this.lastFenced,
            eI = null === LI || void 0 === LI ? void 0 : LI[JL],
            AI = null !== LI && null === LI[BL] && "number" === typeof eI && this.clock.now() - eI >= 100;
          this.watchedNow = II || AI
        }
        return this.watchedNow
      }
    }
    let dL = null;

    function CL() {
      if (null !== dL) return dL;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, aI.f)().stallLabels = "1";
      const II = WebGL2RenderingContext.prototype,
        LI = (eI = II.fenceSync, II => Reflect.apply(eI, II, [oI, 0]));
      var eI;
      const AI = {
          flush: LL(II.flush),
          segFences: "0" !== (0, XI.o)("stallSegs")
        },
        KI = new bI;
      KI.install(II);
      const SI = {
        now: () => performance.now(),
        setTimeout: (II, LI) => window.setTimeout(II, LI),
        clearTimeout: II => {
          window.clearTimeout(II)
        }
      };
      return dL = new zL(KI, LI, SI, TL(), AI), window.bloxdStall = dL.record, dL
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);