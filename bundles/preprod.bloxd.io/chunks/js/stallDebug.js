export const id = 77;
export const ids = [77];
export const modules = {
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
  56044: (hh, bh, Bh) => {
    Bh.d(bh, {
      startStallDebug: () => Cb
    });
    var xh = Bh(8393),
      Vh = Bh(2275),
      kh = Bh(7456),
      Oh = Bh(8114),
      vh = Bh(8122);
    const Zh = 5121,
      Rh = 5120,
      nh = 5125,
      oh = 5124,
      Wh = 5126,
      Th = 32819,
      Hh = 32820,
      th = 33635,
      fh = 33640,
      Xh = 35899,
      Kh = 35902,
      mh = 34042,
      wh = 36269,
      lh = 33319,
      Ch = 33320,
      ih = 6410,
      Yh = 6407,
      Qh = 36248,
      Lh = 6408,
      ph = 36249,
      dh = new Map([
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

    function Ih(hh, bh) {
      switch (bh) {
        case Th:
        case Hh:
        case th:
          return 2;
        case fh:
        case Xh:
        case Kh:
        case mh:
          return 4;
        case wh:
          return 8
      }
      return (bh === Zh || bh === Rh ? 1 : bh === Wh || bh === nh || bh === oh ? 4 : 2) * function(hh) {
        switch (hh) {
          case lh:
          case Ch:
          case ih:
            return 2;
          case Yh:
          case Qh:
            return 3;
          case Lh:
          case ph:
            return 4;
          default:
            return 1
        }
      }(hh)
    }

    function Jh(hh) {
      var bh;
      return null !== (bh = dh.get(hh)) && void 0 !== bh ? bh : 4
    }

    function Sh(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        kh = 0;
      for (let Oh = 0; Oh < Math.max(1, bh); Oh++) kh += Math.max(1, Bh >> Oh) * Math.max(1, xh >> Oh) * Vh;
      return kh * Jh(hh)
    }

    function ah(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (hh instanceof ArrayBuffer) return hh.byteLength;
      if (!ArrayBuffer.isView(hh)) return 0;
      const xh = "BYTES_PER_ELEMENT" in hh ? hh.BYTES_PER_ELEMENT : 1,
        Vh = hh.byteLength / xh,
        kh = Bh > 0 ? Bh : Vh - bh;
      return Math.max(0, kh) * xh
    }

    function Nh(hh) {
      return "number" === typeof hh ? hh : 0
    }

    function gh(hh, bh, Bh, xh, Vh) {
      var kh, Oh, vh;
      const Zh = function(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh, Zh;
          if ("object" !== typeof hh || null === hh || ArrayBuffer.isView(hh)) return null;
          const Rh = null !== (bh = null === (Bh = hh.constructor) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "image",
            nh = hh,
            oh = null !== (xh = null !== (Vh = null !== (kh = nh.naturalWidth) && void 0 !== kh ? kh : nh.videoWidth) && void 0 !== Vh ? Vh : nh.displayWidth) && void 0 !== xh ? xh : nh.width,
            Wh = null !== (Oh = null !== (vh = null !== (Zh = nh.naturalHeight) && void 0 !== Zh ? Zh : nh.videoHeight) && void 0 !== vh ? vh : nh.displayHeight) && void 0 !== Oh ? Oh : nh.height;
          return "number" !== typeof oh || "number" !== typeof Wh ? null : {
            kind: Rh,
            width: oh,
            height: Wh
          }
        }(hh),
        Rh = "number" === typeof xh ? xh : null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.width) && void 0 !== kh ? kh : 0,
        nh = "number" === typeof Vh ? Vh : null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.height) && void 0 !== Oh ? Oh : 0;
      return {
        bytes: Rh * nh * Ih(Nh(bh), Nh(Bh)),
        alloc: 0,
        w: Rh,
        h: nh,
        kind: null !== (vh = null === Zh || void 0 === Zh ? void 0 : Zh.kind) && void 0 !== vh ? vh : "image"
      }
    }

    function Fh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = Nh(bh),
        vh = Nh(Bh),
        Zh = Oh * vh * Math.max(1, Nh(xh)) * Ih(Nh(Vh), Nh(kh));
      return null === hh || void 0 === hh ? {
        bytes: 0,
        alloc: Zh,
        w: Oh,
        h: vh,
        kind: ""
      } : "number" === typeof hh ? {
        bytes: Zh,
        alloc: 0,
        w: Oh,
        h: vh,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(hh) ? {
        bytes: Zh,
        alloc: 0,
        w: Oh,
        h: vh,
        kind: ""
      } : gh(hh, Vh, kh, Oh, vh)
    }

    function sh(hh, bh, Bh) {
      return {
        bytes: "number" === typeof hh ? hh : ah(hh),
        alloc: 0,
        w: Nh(bh),
        h: Nh(Bh),
        kind: "compressed"
      }
    }

    function qh(hh, bh, Bh, xh) {
      return {
        bytes: ah(hh, Nh(Bh), Nh(xh)),
        alloc: bh,
        w: null,
        h: null,
        kind: ""
      }
    }
    class zh {
      constructor(hh, bh) {
        this.cols = hh, this.max = bh, this.rows = [], this.dropped = 0
      }
      push(hh) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(hh), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function ch(hh, bh) {
      return hh.indexOf(bh)
    }

    function Dh(hh) {
      return Math.round(10 * hh) / 10
    }
    const jh = 5e3,
      eh = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      Gh = ["at", "key", "pipe"],
      yh = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ph = ch(yh, "read"),
      rh = ch(yh, "statusMs"),
      Uh = ch(yh, "drawnBefore"),
      Ah = ch(yh, "firstDrawAt");
    class Mh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = hh, this.frame = {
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
        }, this.ups = new zh(eh, jh), this.pipes = new zh(Gh, jh), this.links = new zh(yh, jh), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(hh) {
        return null === this.main || hh === this.main
      }
      takeFrame() {
        const hh = this.frame;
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
        }, hh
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
      install(hh) {
        const bh = (bh, Bh) => {
          Eh(hh, bh, ((hh, bh, xh) => (this.counted(hh) && Bh(hh, bh), (0, vh.g)(xh, hh, bh))))
        };
        Eh(hh, "fenceSync", ((hh, bh, Bh) => (this.main = hh, (0, vh.g)(Bh, hh, bh))));
        for (const Bh of ["createTexture", "createBuffer"]) Eh(hh, Bh, ((hh, bh, Bh) => {
          var xh;
          const Vh = (0, vh.g)(Bh, hh, bh),
            kh = null === (xh = window.bloxdRenderDebug) || void 0 === xh ? void 0 : xh.stallLabel;
          return null !== Vh && "object" === typeof Vh && kh && (this.labels.set(Vh, kh), this.labelled++), Vh
        }));
        bh("activeTexture", ((hh, bh) => {
          let [Bh] = bh;
          this.unit = Bh - Oh.j.TEXTURE0
        })), bh("bindTexture", ((hh, bh) => {
          let [Bh, xh] = bh;
          this.frame.binds++, this.textures.set(65536 * this.unit + Bh, xh)
        }));
        for (const Bh of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) bh(Bh, ((hh, bh) => {
          this.frame.binds++;
          const xh = "bindBuffer" === Bh ? bh[1] : bh[2];
          bh[0] === Oh.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = xh : this.elements.set(this.vao, xh) : this.buffers.set(bh[0], xh)
        }));
        bh("bindVertexArray", ((hh, bh) => {
          let [Bh] = bh;
          this.frame.binds++, this.vao = null !== Bh && void 0 !== Bh ? Bh : null
        })), bh("bindSampler", (() => {
          this.frame.binds++
        })), bh("useProgram", ((hh, bh) => {
          let [Bh] = bh;
          this.frame.binds++, this.program = null !== Bh && void 0 !== Bh ? Bh : null
        })), bh("bindFramebuffer", ((hh, bh) => {
          let [Bh, xh] = bh;
          if (this.frame.binds++, Bh !== Oh.j.FRAMEBUFFER && Bh !== Oh.j.DRAW_FRAMEBUFFER) return;
          const Vh = null !== xh && void 0 !== xh ? xh : null;
          var kh;
          Vh !== this.drawTarget && (null === (kh = this.onTargetSwitch) || void 0 === kh || kh.call(this, hh));
          this.drawTarget = Vh
        }));
        for (const Bh of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) bh(Bh, (() => {
          this.draw()
        }));
        for (const Bh of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) bh(Bh, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        bh("flush", (() => {
          this.frame.flushes++
        }));
        for (const Bh of ["readPixels", "getBufferSubData"]) bh(Bh, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(bh), this.installUploads(hh), this.installLinks(hh, bh), Eh(hh, "getExtension", ((hh, bh, Bh) => {
          const xh = (0, vh.g)(Bh, hh, bh);
          return "WEBGL_multi_draw" === bh[0] && null !== xh && "object" === typeof xh && this.wrapMultiDraw(hh, xh), xh
        }))
      }
      draw() {
        var hh, bh;
        this.frame.draws++, this.pass.draws++;
        const Bh = this.program;
        if (null === Bh || this.drawn.has(Bh)) return;
        this.drawn.add(Bh), this.frame.newPipes++, this.pass.newPipes++;
        const xh = Dh(this.now()),
          Vh = this.programs.get(Bh);
        null !== Vh && void 0 !== Vh && Vh.link && null === Vh.link[Ah] && (Vh.link[Ah] = xh), this.pipes.push([xh, null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== hh ? hh : "?", null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.id) && void 0 !== bh ? bh : 0])
      }
      wrapMultiDraw(hh, bh) {
        var Bh = this;
        const xh = bh;
        if (!xh.bloxdStall) {
          xh.bloxdStall = !0;
          for (const Vh of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const kh = xh[Vh];
            "function" === typeof kh && (xh[Vh] = function() {
              Bh.counted(hh) && Bh.draw();
              for (var xh = arguments.length, Vh = new Array(xh), Oh = 0; Oh < xh; Oh++) Vh[Oh] = arguments[Oh];
              return (0, vh.g)(kh, bh, Vh)
            })
          }
        }
      }
      installAllocations(hh) {
        hh("texStorage2D", ((hh, bh) => {
          const [, Bh, xh, Vh, kh] = bh;
          this.frame.allocBytes += Sh(xh, Bh, Vh, kh)
        })), hh("texStorage3D", ((hh, bh) => {
          const [, Bh, xh, Vh, kh, Oh] = bh;
          this.frame.allocBytes += Sh(xh, Bh, Vh, kh, Oh)
        })), hh("renderbufferStorage", ((hh, bh) => {
          const [, Bh, xh, Vh] = bh;
          this.frame.allocBytes += xh * Vh * Jh(Bh)
        })), hh("renderbufferStorageMultisample", ((hh, bh) => {
          const [, Bh, xh, Vh, kh] = bh;
          this.frame.allocBytes += Math.max(1, Bh) * Vh * kh * Jh(xh)
        }))
      }
      installUploads(hh) {
        const bh = (bh, Bh) => {
          Eh(hh, bh, ((hh, xh, Vh) => {
            if (!this.counted(hh)) return (0, vh.g)(Vh, hh, xh);
            const kh = this.now(),
              Oh = (0, vh.g)(Vh, hh, xh);
            return this.uploaded(bh, xh, Bh(xh), kh, this.now() - kh), Oh
          }))
        };
        bh("texImage2D", (hh => 6 === hh.length ? gh(hh[5], hh[3], hh[4]) : Fh(hh[8], hh[3], hh[4], 1, hh[6], hh[7]))), bh("texSubImage2D", (hh => 7 === hh.length ? gh(hh[6], hh[4], hh[5]) : Fh(hh[8], hh[4], hh[5], 1, hh[6], hh[7]))), bh("texImage3D", (hh => Fh(hh[9], hh[3], hh[4], hh[5], hh[7], hh[8]))), bh("texSubImage3D", (hh => Fh(hh[10], hh[5], hh[6], hh[7], hh[8], hh[9]))), bh("compressedTexImage2D", (hh => sh(hh[6], hh[3], hh[4]))), bh("compressedTexSubImage2D", (hh => sh(hh[7], hh[4], hh[5]))), bh("bufferData", (hh => "number" === typeof hh[1] ? qh(0, hh[1]) : qh(hh[1], 0, hh[3], hh[4]))), bh("bufferSubData", (hh => qh(hh[2], 0, hh[3], hh[4])))
      }
      uploaded(hh, bh, Bh, xh, Vh) {
        if (this.frame.allocBytes += Bh.alloc, 0 !== Bh.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Bh.bytes, this.pass.upBytes += Bh.bytes, Bh.bytes >= 65536 || Vh >= 10) {
            const kh = this.tagOf(hh, bh[0]);
            this.ups.push([Dh(xh), kh, Bh.kind ? `${hh}:${Bh.kind}` : hh, Bh.w, Bh.h, Bh.bytes, Dh(Vh)])
          }
          var kh;
          if (Bh.bytes >= 1048576) null === (kh = this.onBigUpload) || void 0 === kh || kh.call(this)
        }
      }
      tagOf(hh, bh) {
        let Bh;
        if (hh.startsWith("buffer")) Bh = bh !== Oh.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(bh) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const hh = bh > Oh.j.TEXTURE_CUBE_MAP && bh <= Oh.j.TEXTURE_CUBE_MAP + 7 ? Oh.j.TEXTURE_CUBE_MAP : bh;
          Bh = this.textures.get(65536 * this.unit + hh)
        }
        return Bh && this.labels.get(Bh) || "?"
      }
      installLinks(hh, bh) {
        bh("shaderSource", ((hh, bh) => {
          let [Bh, xh] = bh;
          "string" === typeof xh && this.sources.set(Bh, xh)
        })), bh("attachShader", ((hh, bh) => {
          var Bh;
          let [xh, Vh] = bh;
          const kh = null !== (Bh = this.attached.get(xh)) && void 0 !== Bh ? Bh : [];
          kh.push(Vh), this.attached.set(xh, kh)
        })), bh("linkProgram", ((hh, bh) => {
          var Bh;
          let [xh] = bh;
          const Vh = null !== (Bh = this.programs.get(xh)) && void 0 !== Bh ? Bh : {
            id: this.nextProgram++,
            name: this.nameOf(xh),
            link: null
          };
          this.programs.set(xh, Vh), Vh.link && null === Vh.link[Ph] && this.linksPending--, Vh.link = [Vh.id, Vh.name, Dh(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Vh.link)
        })), Eh(hh, "getProgramParameter", ((hh, bh, Bh) => {
          var xh;
          const Vh = bh[1] === Oh.j.LINK_STATUS && this.counted(hh) ? this.programs.get(bh[0]) : void 0;
          if (null !== (null === Vh || void 0 === Vh || null === (xh = Vh.link) || void 0 === xh ? void 0 : xh[Ph])) return (0, vh.g)(Bh, hh, bh);
          const kh = this.now(),
            Zh = (0, vh.g)(Bh, hh, bh),
            Rh = this.now(),
            nh = Vh.link;
          return nh[Ph] = Dh(Rh), nh[rh] = Dh(Rh - kh), nh[Uh] = null === nh[Ah] ? 0 : 1, this.linksPending--, Zh
        }))
      }
      nameOf(hh) {
        for (const Vh of null !== (bh = this.attached.get(hh)) && void 0 !== bh ? bh : []) {
          var bh, Bh, xh;
          const hh = null === (Bh = Oh.y.exec(null !== (xh = this.sources.get(Vh)) && void 0 !== xh ? xh : "")) || void 0 === Bh ? void 0 : Bh[1];
          if (hh) return hh
        }
        return "?"
      }
    }

    function Eh(hh, bh, Bh) {
      (0, vh.j)(hh, bh, (hh => function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        return Bh(this, xh, hh)
      }))
    }
    const uh = 37143;
    class hb {
      constructor(hh) {
        this.fenceSync = hh, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(hh, bh, Bh) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const xh = this.fenceSync(hh);
        return null === xh ? (this.skipped++, !1) : (this.pending.push({
          gl: hh,
          sync: xh,
          row: bh,
          doneCol: Bh
        }), !0)
      }
      poll(hh, bh) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Bh = null === bh || hh - bh > 8;
        let xh = 0;
        for (const Vh of this.pending) {
          if (Vh.gl.isContextLost()) {
            xh++;
            continue
          }
          const bh = Vh.gl.getSyncParameter(Vh.sync, 37140);
          if (37144 === bh) break;
          37145 === bh ? (Vh.row[Vh.doneCol] = Dh(hh), Vh.row[Vh.doneCol + 1] = Bh ? 1 : 0, Bh && this.lateDone++, Vh.gl.deleteSync(Vh.sync), xh++) : (Vh.row[Vh.doneCol + 1] = -1, xh++)
        }
        this.pending.splice(0, xh)
      }
      dropAll() {
        for (const hh of this.pending) hh.gl.isContextLost() || hh.gl.deleteSync(hh.sync);
        this.pending.length = 0
      }
    }

    function bb(hh) {
      return bh => {
        Reflect.apply(hh, bh, [])
      }
    }
    const Bb = ["due", "ran", "n"];
    class xb {
      constructor(hh, bh) {
        this.clock = hh, this.ZC = bh, this.rows = new zh(Bb, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pW = () => {
          const hh = this.clock.now();
          this.keep(this.due, hh);
          const bh = this.lastRan;
          this.lastRan = hh, this.ZC(hh, bh), hh >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(hh) {
        this.stopAtMs = hh, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(hh) {
        this.stopAtMs = hh
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pW, 4)
      }
      keep(hh, bh) {
        const Bh = bh - hh <= 2;
        if (Bh && null !== this.run) return this.run[1] = Dh(bh), void this.run[2]++;
        const xh = [Dh(hh), Dh(bh), 1];
        this.run = this.rows.push(xh) && Bh ? xh : null
      }
    }
    var Vb = Bh(1681);
    const kb = 40,
      Ob = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      vb = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Zb extends zh {
      constructor() {
        super(Ob, 6e3), this.scriptCols = vb, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Rb(hh) {
      const bh = String(null !== hh && void 0 !== hh ? hh : ""),
        Bh = bh.search(/[?#]/);
      return (Bh < 0 ? bh : bh.slice(0, Bh)).slice(0, 300)
    }

    function nb(hh) {
      const bh = String(null !== hh && void 0 !== hh ? hh : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(bh) ? Rb(bh) : bh).slice(0, 200)
    }

    function ob(hh) {
      return "number" === typeof hh ? Dh(hh) : null
    }

    function Wb() {
      const hh = new Zb;
      return hh.supported = null !== (0, Vb.c)("long-animation-frame", (bh => {
        hh.push(function(hh) {
          const bh = Array.from(hh.scripts);
          return [ob(hh.startTime), ob(hh.duration), ob(hh.blockingDuration), ob(hh.renderStart), ob(hh.styleAndLayoutStart), Math.max(0, bh.length - kb), bh.slice(0, kb).map((hh => {
            var bh, Bh, xh, Vh;
            return [String(null !== (bh = hh.name) && void 0 !== bh ? bh : "").slice(0, 80), nb(hh.invoker), String(null !== (Bh = hh.invokerType) && void 0 !== Bh ? Bh : ""), Rb(hh.sourceURL), String(null !== (xh = hh.sourceFunctionName) && void 0 !== xh ? xh : "").slice(0, 120), null !== (Vh = hh.sourceCharPosition) && void 0 !== Vh ? Vh : null, ob(hh.startTime), ob(hh.executionStart), ob(hh.duration), ob(hh.forcedStyleAndLayoutDuration), ob(hh.pauseDuration)]
          }))]
        }(bh))
      })), hh
    }
    const Tb = 12e4,
      Hb = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      tb = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      fb = ch(Hb, "sub"),
      Xb = ch(Hb, "done"),
      Kb = ch(tb, "f"),
      mb = ch(tb, "done");
    class wb {
      constructor(hh, bh, Bh, xh, Vh) {
        this.gl = hh, this.clock = Bh, this.options = Vh, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pW = (hh, bh) => {
          this.fences.poll(hh, bh), null !== this.until && hh >= this.until && this.endCapture()
        }, this.targetSwitch = hh => {
          if (null === this.until || hh !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const bh = this.gl.pass;
          if (bh.draws + bh.clears + bh.upBytes === 0 || hh.isContextLost()) return;
          const Bh = [null, this.segsThisFrame.length, Dh(this.clock.now()), null, null, bh.draws, bh.newPipes, bh.upBytes];
          this.fences.put(hh, Bh, mb) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Bh), this.record.segs.push(Bh))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new hb(bh), this.heartbeat = new xb(Bh, this.pW), hh.onTargetSwitch = this.targetSwitch, hh.onBigUpload = this.bigUpload;
        const kh = this.fences;
        this.record = {
          version: 1,
          segFences: Vh.segFences,
          get labelled() {
            return hh.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new zh(Hb, 12e3),
          segs: new zh(tb, 4e4),
          ups: hh.ups,
          pipes: hh.pipes,
          links: hh.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return kh.polls
            },
            get lateN() {
              return kh.lateDone
            },
            get skipped() {
              return kh.skipped
            }
          },
          loaf: xh
        }
      }
      joined() {
        const hh = this.clock.now();
        this.record.joined.push(Dh(hh)), this.setUntil(hh + Tb), this.heartbeat.start(hh + Tb)
      }
      view() {
        const hh = this.clock.now();
        this.record.view = Dh(hh), this.framesSinceView = 0, null !== this.until && (this.setUntil(hh + 25e3), this.heartbeat.stopAt(hh + 25e3))
      }
      frame(hh, bh) {
        const Bh = this.gl.takeFrame(),
          Vh = this.gl.main,
          kh = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Oh = hh.headerWord(xh.Z.FrameIndex);
        for (const xh of kh) xh[Kb] = Oh;
        if (null === this.until) return void this.gl.resetPass();
        const vh = hh.headerWord(xh.Z.Pacing) & xh.tb.AheadMask,
          Zh = [Oh, Dh(bh), null, null, null, Bh.draws, Bh.binds, Bh.newPipes, Bh.upCalls];
        Zh.push(Bh.upBytes, Bh.allocBytes, Bh.readbacks, this.gl.linksPending, vh);
        if ((Bh.draws + Bh.clears + Bh.upCalls + Bh.binds > 0 || this.uploadOwed) && null !== Vh && !Vh.isContextLost()) {
          const hh = Dh(this.clock.now());
          this.fences.put(Vh, Zh, Xb) && (Zh[fb] = hh, this.lastFenced = Zh, Bh.flushes > 0 && this.options.flush(Vh))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Zh)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(hh) {
        this.until = hh, this.record.until = Dh(hh)
      }
      watched() {
        if (null === this.watchedNow) {
          const hh = null !== this.framesSinceView && this.framesSinceView < 300,
            bh = this.lastFenced,
            Bh = null === bh || void 0 === bh ? void 0 : bh[fb],
            xh = null !== bh && null === bh[Xb] && "number" === typeof Bh && this.clock.now() - Bh >= 100;
          this.watchedNow = hh || xh
        }
        return this.watchedNow
      }
    }
    let lb = null;

    function Cb() {
      if (null !== lb) return lb;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, kh.f)().stallLabels = "1";
      const hh = WebGL2RenderingContext.prototype,
        bh = (Bh = hh.fenceSync, hh => Reflect.apply(Bh, hh, [uh, 0]));
      var Bh;
      const xh = {
          flush: bb(hh.flush),
          segFences: "0" !== (0, Vh.i)("stallSegs")
        },
        Oh = new Mh;
      Oh.install(hh);
      const vh = {
        now: () => performance.now(),
        setTimeout: (hh, bh) => window.setTimeout(hh, bh),
        clearTimeout: hh => {
          window.clearTimeout(hh)
        }
      };
      return lb = new wb(Oh, bh, vh, Wb(), xh), window.bloxdStall = lb.record, lb
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);