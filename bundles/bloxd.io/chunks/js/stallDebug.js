export const id = 77;
export const ids = [77];
export const modules = {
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
  56598: (UU, pU, aU) => {
    aU.d(pU, {
      startStallDebug: () => Rp
    });
    var EU = aU(8673),
      cU = aU(2387),
      XU = aU(7771),
      dU = aU(8419),
      HU = aU(8425);
    const sU = 5121,
      hU = 5120,
      DU = 5125,
      vU = 5124,
      AU = 5126,
      nU = 32819,
      MU = 32820,
      KU = 33635,
      VU = 33640,
      bU = 35899,
      CU = 35902,
      rU = 34042,
      TU = 36269,
      fU = 33319,
      WU = 33320,
      qU = 6410,
      lU = 6407,
      RU = 36248,
      FU = 6408,
      PU = 36249,
      IU = new Map([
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

    function ZU(UU, pU) {
      switch (pU) {
        case nU:
        case MU:
        case KU:
          return 2;
        case VU:
        case bU:
        case CU:
        case rU:
          return 4;
        case TU:
          return 8
      }
      return (pU === sU || pU === hU ? 1 : pU === AU || pU === DU || pU === vU ? 4 : 2) * xU(UU)
    }

    function xU(UU) {
      switch (UU) {
        case fU:
        case WU:
        case qU:
          return 2;
        case lU:
        case RU:
          return 3;
        case FU:
        case PU:
          return 4;
        default:
          return 1
      }
    }

    function zU(UU) {
      var pU;
      return null !== (pU = IU.get(UU)) && void 0 !== pU ? pU : 4
    }

    function BU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        XU = 0;
      for (let dU = 0; dU < Math.max(1, pU); dU++) XU += Math.max(1, aU >> dU) * Math.max(1, EU >> dU) * cU;
      return XU * zU(UU)
    }

    function uU(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU;
      if ("object" !== typeof UU || null === UU || ArrayBuffer.isView(UU)) return null;
      const hU = null !== (pU = null === (aU = UU.constructor) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : "image",
        DU = UU,
        vU = null !== (EU = null !== (cU = null !== (XU = DU.naturalWidth) && void 0 !== XU ? XU : DU.videoWidth) && void 0 !== cU ? cU : DU.displayWidth) && void 0 !== EU ? EU : DU.width,
        AU = null !== (dU = null !== (HU = null !== (sU = DU.naturalHeight) && void 0 !== sU ? sU : DU.videoHeight) && void 0 !== HU ? HU : DU.displayHeight) && void 0 !== dU ? dU : DU.height;
      return "number" !== typeof vU || "number" !== typeof AU ? null : {
        kind: hU,
        width: vU,
        height: AU
      }
    }

    function YU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return UU.byteLength;
      if (!ArrayBuffer.isView(UU)) return 0;
      const EU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        cU = UU.byteLength / EU,
        XU = aU > 0 ? aU : cU - pU;
      return Math.max(0, XU) * EU
    }

    function NU(UU) {
      return "number" === typeof UU ? UU : 0
    }

    function LU(UU, pU, aU, EU, cU) {
      var XU, dU, HU;
      const sU = uU(UU),
        hU = "number" === typeof EU ? EU : null !== (XU = null === sU || void 0 === sU ? void 0 : sU.width) && void 0 !== XU ? XU : 0,
        DU = "number" === typeof cU ? cU : null !== (dU = null === sU || void 0 === sU ? void 0 : sU.height) && void 0 !== dU ? dU : 0;
      return {
        bytes: hU * DU * ZU(NU(pU), NU(aU)),
        alloc: 0,
        w: hU,
        h: DU,
        kind: null !== (HU = null === sU || void 0 === sU ? void 0 : sU.kind) && void 0 !== HU ? HU : "image"
      }
    }

    function GU(UU, pU, aU, EU, cU, XU) {
      const dU = NU(pU),
        HU = NU(aU),
        sU = dU * HU * Math.max(1, NU(EU)) * ZU(NU(cU), NU(XU));
      return null === UU || void 0 === UU ? {
        bytes: 0,
        alloc: sU,
        w: dU,
        h: HU,
        kind: ""
      } : "number" === typeof UU ? {
        bytes: sU,
        alloc: 0,
        w: dU,
        h: HU,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(UU) ? {
        bytes: sU,
        alloc: 0,
        w: dU,
        h: HU,
        kind: ""
      } : LU(UU, cU, XU, dU, HU)
    }

    function SU(UU, pU, aU) {
      return {
        bytes: "number" === typeof UU ? UU : YU(UU),
        alloc: 0,
        w: NU(pU),
        h: NU(aU),
        kind: "compressed"
      }
    }

    function iU(UU, pU, aU, EU) {
      return {
        bytes: YU(UU, NU(aU), NU(EU)),
        alloc: pU,
        w: null,
        h: null,
        kind: ""
      }
    }
    class jU {
      constructor(UU, pU) {
        this.cols = UU, this.max = pU, this.rows = [], this.dropped = 0
      }
      push(UU) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(UU), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function eU(UU, pU) {
      return UU.indexOf(pU)
    }

    function QU(UU) {
      return Math.round(10 * UU) / 10
    }
    const tU = 5e3,
      JU = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      yU = ["at", "key", "pipe"],
      kU = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      oU = eU(kU, "read"),
      gU = eU(kU, "statusMs"),
      mU = eU(kU, "drawnBefore"),
      wU = eU(kU, "firstDrawAt");
    class OU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = UU, this.frame = {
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
        }, this.ups = new jU(JU, tU), this.pipes = new jU(yU, tU), this.links = new jU(kU, tU), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(UU) {
        return null === this.main || UU === this.main
      }
      takeFrame() {
        const UU = this.frame;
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
        }, UU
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
      install(UU) {
        const pU = (pU, aU) => {
          Up(UU, pU, ((UU, pU, EU) => (this.counted(UU) && aU(UU, pU), (0, HU.g)(EU, UU, pU))))
        };
        Up(UU, "fenceSync", ((UU, pU, aU) => (this.main = UU, (0, HU.g)(aU, UU, pU))));
        for (const aU of ["createTexture", "createBuffer"]) Up(UU, aU, ((UU, pU, aU) => {
          var EU;
          const cU = (0, HU.g)(aU, UU, pU),
            XU = null === (EU = window.bloxdRenderDebug) || void 0 === EU ? void 0 : EU.stallLabel;
          return null !== cU && "object" === typeof cU && XU && (this.labels.set(cU, XU), this.labelled++), cU
        }));
        pU("activeTexture", ((UU, pU) => {
          let [aU] = pU;
          this.unit = aU - dU.h.TEXTURE0
        })), pU("bindTexture", ((UU, pU) => {
          let [aU, EU] = pU;
          this.frame.binds++, this.textures.set(65536 * this.unit + aU, EU)
        }));
        for (const aU of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) pU(aU, ((UU, pU) => {
          this.frame.binds++;
          const EU = "bindBuffer" === aU ? pU[1] : pU[2];
          pU[0] === dU.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = EU : this.elements.set(this.vao, EU) : this.buffers.set(pU[0], EU)
        }));
        pU("bindVertexArray", ((UU, pU) => {
          let [aU] = pU;
          this.frame.binds++, this.vao = null !== aU && void 0 !== aU ? aU : null
        })), pU("bindSampler", (() => {
          this.frame.binds++
        })), pU("useProgram", ((UU, pU) => {
          let [aU] = pU;
          this.frame.binds++, this.program = null !== aU && void 0 !== aU ? aU : null
        })), pU("bindFramebuffer", ((UU, pU) => {
          let [aU, EU] = pU;
          if (this.frame.binds++, aU !== dU.h.FRAMEBUFFER && aU !== dU.h.DRAW_FRAMEBUFFER) return;
          const cU = null !== EU && void 0 !== EU ? EU : null;
          var XU;
          cU !== this.drawTarget && (null === (XU = this.onTargetSwitch) || void 0 === XU || XU.call(this, UU));
          this.drawTarget = cU
        }));
        for (const aU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) pU(aU, (() => {
          this.draw()
        }));
        for (const aU of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) pU(aU, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        pU("flush", (() => {
          this.frame.flushes++
        }));
        for (const aU of ["readPixels", "getBufferSubData"]) pU(aU, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(pU), this.installUploads(UU), this.installLinks(UU, pU), Up(UU, "getExtension", ((UU, pU, aU) => {
          const EU = (0, HU.g)(aU, UU, pU);
          return "WEBGL_multi_draw" === pU[0] && null !== EU && "object" === typeof EU && this.wrapMultiDraw(UU, EU), EU
        }))
      }
      draw() {
        var UU, pU;
        this.frame.draws++, this.pass.draws++;
        const aU = this.program;
        if (null === aU || this.drawn.has(aU)) return;
        this.drawn.add(aU), this.frame.newPipes++, this.pass.newPipes++;
        const EU = QU(this.now()),
          cU = this.programs.get(aU);
        null !== cU && void 0 !== cU && cU.link && null === cU.link[wU] && (cU.link[wU] = EU), this.pipes.push([EU, null !== (UU = null === cU || void 0 === cU ? void 0 : cU.name) && void 0 !== UU ? UU : "?", null !== (pU = null === cU || void 0 === cU ? void 0 : cU.id) && void 0 !== pU ? pU : 0])
      }
      wrapMultiDraw(UU, pU) {
        var aU = this;
        const EU = pU;
        if (!EU.bloxdStall) {
          EU.bloxdStall = !0;
          for (const cU of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const XU = EU[cU];
            "function" === typeof XU && (EU[cU] = function() {
              aU.counted(UU) && aU.draw();
              for (var EU = arguments.length, cU = new Array(EU), dU = 0; dU < EU; dU++) cU[dU] = arguments[dU];
              return (0, HU.g)(XU, pU, cU)
            })
          }
        }
      }
      installAllocations(UU) {
        UU("texStorage2D", ((UU, pU) => {
          const [, aU, EU, cU, XU] = pU;
          this.frame.allocBytes += BU(EU, aU, cU, XU)
        })), UU("texStorage3D", ((UU, pU) => {
          const [, aU, EU, cU, XU, dU] = pU;
          this.frame.allocBytes += BU(EU, aU, cU, XU, dU)
        })), UU("renderbufferStorage", ((UU, pU) => {
          const [, aU, EU, cU] = pU;
          this.frame.allocBytes += EU * cU * zU(aU)
        })), UU("renderbufferStorageMultisample", ((UU, pU) => {
          const [, aU, EU, cU, XU] = pU;
          this.frame.allocBytes += Math.max(1, aU) * cU * XU * zU(EU)
        }))
      }
      installUploads(UU) {
        const pU = (pU, aU) => {
          Up(UU, pU, ((UU, EU, cU) => {
            if (!this.counted(UU)) return (0, HU.g)(cU, UU, EU);
            const XU = this.now(),
              dU = (0, HU.g)(cU, UU, EU);
            return this.uploaded(pU, EU, aU(EU), XU, this.now() - XU), dU
          }))
        };
        pU("texImage2D", (UU => 6 === UU.length ? LU(UU[5], UU[3], UU[4]) : GU(UU[8], UU[3], UU[4], 1, UU[6], UU[7]))), pU("texSubImage2D", (UU => 7 === UU.length ? LU(UU[6], UU[4], UU[5]) : GU(UU[8], UU[4], UU[5], 1, UU[6], UU[7]))), pU("texImage3D", (UU => GU(UU[9], UU[3], UU[4], UU[5], UU[7], UU[8]))), pU("texSubImage3D", (UU => GU(UU[10], UU[5], UU[6], UU[7], UU[8], UU[9]))), pU("compressedTexImage2D", (UU => SU(UU[6], UU[3], UU[4]))), pU("compressedTexSubImage2D", (UU => SU(UU[7], UU[4], UU[5]))), pU("bufferData", (UU => "number" === typeof UU[1] ? iU(0, UU[1]) : iU(UU[1], 0, UU[3], UU[4]))), pU("bufferSubData", (UU => iU(UU[2], 0, UU[3], UU[4])))
      }
      uploaded(UU, pU, aU, EU, cU) {
        if (this.frame.allocBytes += aU.alloc, 0 !== aU.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += aU.bytes, this.pass.upBytes += aU.bytes, aU.bytes >= 65536 || cU >= 10) {
            const XU = this.tagOf(UU, pU[0]);
            this.ups.push([QU(EU), XU, aU.kind ? `${UU}:${aU.kind}` : UU, aU.w, aU.h, aU.bytes, QU(cU)])
          }
          var XU;
          if (aU.bytes >= 1048576) null === (XU = this.onBigUpload) || void 0 === XU || XU.call(this)
        }
      }
      tagOf(UU, pU) {
        let aU;
        if (UU.startsWith("buffer")) aU = pU !== dU.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(pU) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const UU = pU > dU.h.TEXTURE_CUBE_MAP && pU <= dU.h.TEXTURE_CUBE_MAP + 7 ? dU.h.TEXTURE_CUBE_MAP : pU;
          aU = this.textures.get(65536 * this.unit + UU)
        }
        return aU && this.labels.get(aU) || "?"
      }
      installLinks(UU, pU) {
        pU("shaderSource", ((UU, pU) => {
          let [aU, EU] = pU;
          "string" === typeof EU && this.sources.set(aU, EU)
        })), pU("attachShader", ((UU, pU) => {
          var aU;
          let [EU, cU] = pU;
          const XU = null !== (aU = this.attached.get(EU)) && void 0 !== aU ? aU : [];
          XU.push(cU), this.attached.set(EU, XU)
        })), pU("linkProgram", ((UU, pU) => {
          var aU;
          let [EU] = pU;
          const cU = null !== (aU = this.programs.get(EU)) && void 0 !== aU ? aU : {
            id: this.nextProgram++,
            name: this.nameOf(EU),
            link: null
          };
          this.programs.set(EU, cU), cU.link && null === cU.link[oU] && this.linksPending--, cU.link = [cU.id, cU.name, QU(this.now()), null, null, 0, null], this.linksPending++, this.links.push(cU.link)
        })), Up(UU, "getProgramParameter", ((UU, pU, aU) => {
          var EU;
          const cU = pU[1] === dU.h.LINK_STATUS && this.counted(UU) ? this.programs.get(pU[0]) : void 0;
          if (null !== (null === cU || void 0 === cU || null === (EU = cU.link) || void 0 === EU ? void 0 : EU[oU])) return (0, HU.g)(aU, UU, pU);
          const XU = this.now(),
            sU = (0, HU.g)(aU, UU, pU),
            hU = this.now(),
            DU = cU.link;
          return DU[oU] = QU(hU), DU[gU] = QU(hU - XU), DU[mU] = null === DU[wU] ? 0 : 1, this.linksPending--, sU
        }))
      }
      nameOf(UU) {
        for (const cU of null !== (pU = this.attached.get(UU)) && void 0 !== pU ? pU : []) {
          var pU, aU, EU;
          const UU = null === (aU = dU.x.exec(null !== (EU = this.sources.get(cU)) && void 0 !== EU ? EU : "")) || void 0 === aU ? void 0 : aU[1];
          if (UU) return UU
        }
        return "?"
      }
    }

    function Up(UU, pU, aU) {
      (0, HU.k)(UU, pU, (UU => function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        return aU(this, EU, UU)
      }))
    }
    const pp = 37143;
    class ap {
      constructor(UU) {
        this.fenceSync = UU, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(UU, pU, aU) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const EU = this.fenceSync(UU);
        return null === EU ? (this.skipped++, !1) : (this.pending.push({
          gl: UU,
          sync: EU,
          row: pU,
          doneCol: aU
        }), !0)
      }
      poll(UU, pU) {
        if (0 === this.pending.length) return;
        this.polls++;
        const aU = null === pU || UU - pU > 8;
        let EU = 0;
        for (const cU of this.pending) {
          if (cU.gl.isContextLost()) {
            EU++;
            continue
          }
          const pU = cU.gl.getSyncParameter(cU.sync, 37140);
          if (37144 === pU) break;
          37145 === pU ? (cU.row[cU.doneCol] = QU(UU), cU.row[cU.doneCol + 1] = aU ? 1 : 0, aU && this.lateDone++, cU.gl.deleteSync(cU.sync), EU++) : (cU.row[cU.doneCol + 1] = -1, EU++)
        }
        this.pending.splice(0, EU)
      }
      dropAll() {
        for (const UU of this.pending) UU.gl.isContextLost() || UU.gl.deleteSync(UU.sync);
        this.pending.length = 0
      }
    }

    function Ep(UU) {
      return pU => {
        Reflect.apply(UU, pU, [])
      }
    }
    const cp = ["due", "ran", "n"];
    class Xp {
      constructor(UU, pU) {
        this.clock = UU, this.ZC = pU, this.rows = new jU(cp, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.rA = () => {
          const UU = this.clock.now();
          this.keep(this.due, UU);
          const pU = this.lastRan;
          this.lastRan = UU, this.ZC(UU, pU), UU >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(UU) {
        this.stopAtMs = UU, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(UU) {
        this.stopAtMs = UU
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.rA, 4)
      }
      keep(UU, pU) {
        const aU = pU - UU <= 2;
        if (aU && null !== this.run) return this.run[1] = QU(pU), void this.run[2]++;
        const EU = [QU(UU), QU(pU), 1];
        this.run = this.rows.push(EU) && aU ? EU : null
      }
    }
    var dp = aU(1790);
    const Hp = 40,
      sp = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      hp = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Dp extends jU {
      constructor() {
        super(sp, 6e3), this.scriptCols = hp, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function vp(UU) {
      const pU = String(null !== UU && void 0 !== UU ? UU : ""),
        aU = pU.search(/[?#]/);
      return (aU < 0 ? pU : pU.slice(0, aU)).slice(0, 300)
    }

    function Ap(UU) {
      const pU = String(null !== UU && void 0 !== UU ? UU : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(pU) ? vp(pU) : pU).slice(0, 200)
    }

    function np(UU) {
      return "number" === typeof UU ? QU(UU) : null
    }

    function Mp(UU) {
      const pU = Array.from(UU.scripts);
      return [np(UU.startTime), np(UU.duration), np(UU.blockingDuration), np(UU.renderStart), np(UU.styleAndLayoutStart), Math.max(0, pU.length - Hp), pU.slice(0, Hp).map((UU => {
        var pU, aU, EU, cU;
        return [String(null !== (pU = UU.name) && void 0 !== pU ? pU : "").slice(0, 80), Ap(UU.invoker), String(null !== (aU = UU.invokerType) && void 0 !== aU ? aU : ""), vp(UU.sourceURL), String(null !== (EU = UU.sourceFunctionName) && void 0 !== EU ? EU : "").slice(0, 120), null !== (cU = UU.sourceCharPosition) && void 0 !== cU ? cU : null, np(UU.startTime), np(UU.executionStart), np(UU.duration), np(UU.forcedStyleAndLayoutDuration), np(UU.pauseDuration)]
      }))]
    }

    function Kp() {
      const UU = new Dp;
      return UU.supported = null !== (0, dp.e)("long-animation-frame", (pU => {
        UU.push(Mp(pU))
      })), UU
    }
    const Vp = 12e4,
      bp = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Cp = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      rp = eU(bp, "sub"),
      Tp = eU(bp, "done"),
      fp = eU(Cp, "f"),
      Wp = eU(Cp, "done");
    class qp {
      constructor(UU, pU, aU, EU, cU) {
        this.gl = UU, this.clock = aU, this.options = cU, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.rA = (UU, pU) => {
          this.fences.poll(UU, pU), null !== this.until && UU >= this.until && this.endCapture()
        }, this.targetSwitch = UU => {
          if (null === this.until || UU !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const pU = this.gl.pass;
          if (pU.draws + pU.clears + pU.upBytes === 0 || UU.isContextLost()) return;
          const aU = [null, this.segsThisFrame.length, QU(this.clock.now()), null, null, pU.draws, pU.newPipes, pU.upBytes];
          this.fences.put(UU, aU, Wp) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(aU), this.record.segs.push(aU))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new ap(pU), this.heartbeat = new Xp(aU, this.rA), UU.onTargetSwitch = this.targetSwitch, UU.onBigUpload = this.bigUpload;
        const XU = this.fences;
        this.record = {
          version: 1,
          segFences: cU.segFences,
          get labelled() {
            return UU.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new jU(bp, 12e3),
          segs: new jU(Cp, 4e4),
          ups: UU.ups,
          pipes: UU.pipes,
          links: UU.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return XU.polls
            },
            get lateN() {
              return XU.lateDone
            },
            get skipped() {
              return XU.skipped
            }
          },
          loaf: EU
        }
      }
      joined() {
        const UU = this.clock.now();
        this.record.joined.push(QU(UU)), this.setUntil(UU + Vp), this.heartbeat.start(UU + Vp)
      }
      view() {
        const UU = this.clock.now();
        this.record.view = QU(UU), this.framesSinceView = 0, null !== this.until && (this.setUntil(UU + 25e3), this.heartbeat.stopAt(UU + 25e3))
      }
      frame(UU, pU) {
        const aU = this.gl.takeFrame(),
          cU = this.gl.main,
          XU = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const dU = UU.headerWord(EU.mb.FrameIndex);
        for (const EU of XU) EU[fp] = dU;
        if (null === this.until) return void this.gl.resetPass();
        const HU = UU.headerWord(EU.mb.Pacing) & EU.Qb.AheadMask,
          sU = [dU, QU(pU), null, null, null, aU.draws, aU.binds, aU.newPipes, aU.upCalls];
        sU.push(aU.upBytes, aU.allocBytes, aU.readbacks, this.gl.linksPending, HU);
        if ((aU.draws + aU.clears + aU.upCalls + aU.binds > 0 || this.uploadOwed) && null !== cU && !cU.isContextLost()) {
          const UU = QU(this.clock.now());
          this.fences.put(cU, sU, Tp) && (sU[rp] = UU, this.lastFenced = sU, aU.flushes > 0 && this.options.flush(cU))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(sU)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(UU) {
        this.until = UU, this.record.until = QU(UU)
      }
      watched() {
        if (null === this.watchedNow) {
          const UU = null !== this.framesSinceView && this.framesSinceView < 300,
            pU = this.lastFenced,
            aU = null === pU || void 0 === pU ? void 0 : pU[rp],
            EU = null !== pU && null === pU[Tp] && "number" === typeof aU && this.clock.now() - aU >= 100;
          this.watchedNow = UU || EU
        }
        return this.watchedNow
      }
    }
    let lp = null;

    function Rp() {
      if (null !== lp) return lp;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, XU.e)().stallLabels = "1";
      const UU = WebGL2RenderingContext.prototype,
        pU = (aU = UU.fenceSync, UU => Reflect.apply(aU, UU, [pp, 0]));
      var aU;
      const EU = {
          flush: Ep(UU.flush),
          segFences: "0" !== (0, cU.k)("stallSegs")
        },
        dU = new OU;
      dU.install(UU);
      const HU = {
        now: () => performance.now(),
        setTimeout: (UU, pU) => window.setTimeout(UU, pU),
        clearTimeout: UU => {
          window.clearTimeout(UU)
        }
      };
      return lp = new qp(dU, pU, HU, Kp(), EU), window.bloxdStall = lp.record, lp
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);