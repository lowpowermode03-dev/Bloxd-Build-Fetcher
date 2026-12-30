export const id = 77;
export const ids = [77];
export const modules = {
  8238: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => Mw,
      B: () => mw,
      D: () => tw,
      G: () => vw,
      J: () => Dw,
      N: () => Iw,
      R: () => Nw,
      V: () => Ew,
      W: () => nw,
      Z: () => ow,
      bb: () => Vw,
      e: () => Ww,
      g: () => Sw,
      i: () => Cw,
      l: () => sw,
      o: () => Yw,
      r: () => Ow,
      v: () => Hw,
      w: () => bw,
      x: () => Kw
    });
    const sw = {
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
      Kw = "_vs2fs_location0";

    function ow(ww) {
      return ww.replace(`\nvec3 ${Kw} = vec3(0);\n`, `\nout vec3 ${Kw};\n`)
    }
    const vw = 0,
      Ow = 4,
      Ww = 6,
      Sw = [0, 1, 2, 0, 2, 3],
      Cw = 2048,
      Hw = 4,
      bw = 256,
      mw = 64,
      Dw = 268435456,
      Yw = 65536,
      tw = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Mw(ww) {
      return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
    }
    const nw = [],
      Vw = new WeakMap,
      Iw = new WeakMap,
      Nw = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Pw = 1;
    const yw = new WeakMap;

    function Ew(ww) {
      if (null === ww) return 0;
      let dw = yw.get(ww);
      return void 0 === dw && (dw = Pw++, yw.set(ww, dw)), dw
    }
  },
  8242: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => ow,
      h: () => vw,
      l: () => Ow
    });
    var sw = xw(8244);
    const Kw = 20,
      ow = 24,
      vw = Reflect.apply;

    function Ow(ww, dw, xw) {
      if (!ww) return;
      const Kw = ww[dw];
      if ("function" === typeof Kw) {
        const ow = xw(Kw);
        ww[dw] = ow, (0, sw.f)(ow, Kw)
      }
    }
  },
  55935: (ww, dw, xw) => {
    xw.d(dw, {
      startStallDebug: () => Pd
    });
    var sw = xw(8527),
      Kw = xw(2482),
      ow = xw(7586),
      vw = xw(8238),
      Ow = xw(8242);
    const Ww = 5121,
      Sw = 5120,
      Cw = 5125,
      Hw = 5124,
      bw = 5126,
      mw = 32819,
      Dw = 32820,
      Yw = 33635,
      tw = 33640,
      Mw = 35899,
      nw = 35902,
      Vw = 34042,
      Iw = 36269,
      Nw = 33319,
      Pw = 33320,
      yw = 6410,
      Ew = 6407,
      fw = 36248,
      Jw = 6408,
      pw = 36249,
      Tw = new Map([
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

    function Uw(ww, dw) {
      switch (dw) {
        case mw:
        case Dw:
        case Yw:
          return 2;
        case tw:
        case Mw:
        case nw:
        case Vw:
          return 4;
        case Iw:
          return 8
      }
      return (dw === Ww || dw === Sw ? 1 : dw === bw || dw === Cw || dw === Hw ? 4 : 2) * function(ww) {
        switch (ww) {
          case Nw:
          case Pw:
          case yw:
            return 2;
          case Ew:
          case fw:
            return 3;
          case Jw:
          case pw:
            return 4;
          default:
            return 1
        }
      }(ww)
    }

    function iw(ww) {
      var dw;
      return null !== (dw = Tw.get(ww)) && void 0 !== dw ? dw : 4
    }

    function aw(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ow = 0;
      for (let vw = 0; vw < Math.max(1, dw); vw++) ow += Math.max(1, xw >> vw) * Math.max(1, sw >> vw) * Kw;
      return ow * iw(ww)
    }

    function Aw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ww instanceof ArrayBuffer) return ww.byteLength;
      if (!ArrayBuffer.isView(ww)) return 0;
      const sw = "BYTES_PER_ELEMENT" in ww ? ww.BYTES_PER_ELEMENT : 1,
        Kw = ww.byteLength / sw,
        ow = xw > 0 ? xw : Kw - dw;
      return Math.max(0, ow) * sw
    }

    function jw(ww) {
      return "number" === typeof ww ? ww : 0
    }

    function hw(ww, dw, xw, sw, Kw) {
      var ow, vw, Ow;
      const Ww = function(ww) {
          var dw, xw, sw, Kw, ow, vw, Ow, Ww;
          if ("object" !== typeof ww || null === ww || ArrayBuffer.isView(ww)) return null;
          const Sw = null !== (dw = null === (xw = ww.constructor) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : "image",
            Cw = ww,
            Hw = null !== (sw = null !== (Kw = null !== (ow = Cw.naturalWidth) && void 0 !== ow ? ow : Cw.videoWidth) && void 0 !== Kw ? Kw : Cw.displayWidth) && void 0 !== sw ? sw : Cw.width,
            bw = null !== (vw = null !== (Ow = null !== (Ww = Cw.naturalHeight) && void 0 !== Ww ? Ww : Cw.videoHeight) && void 0 !== Ow ? Ow : Cw.displayHeight) && void 0 !== vw ? vw : Cw.height;
          return "number" !== typeof Hw || "number" !== typeof bw ? null : {
            kind: Sw,
            width: Hw,
            height: bw
          }
        }(ww),
        Sw = "number" === typeof sw ? sw : null !== (ow = null === Ww || void 0 === Ww ? void 0 : Ww.width) && void 0 !== ow ? ow : 0,
        Cw = "number" === typeof Kw ? Kw : null !== (vw = null === Ww || void 0 === Ww ? void 0 : Ww.height) && void 0 !== vw ? vw : 0;
      return {
        bytes: Sw * Cw * Uw(jw(dw), jw(xw)),
        alloc: 0,
        w: Sw,
        h: Cw,
        kind: null !== (Ow = null === Ww || void 0 === Ww ? void 0 : Ww.kind) && void 0 !== Ow ? Ow : "image"
      }
    }

    function qw(ww, dw, xw, sw, Kw, ow) {
      const vw = jw(dw),
        Ow = jw(xw),
        Ww = vw * Ow * Math.max(1, jw(sw)) * Uw(jw(Kw), jw(ow));
      return null === ww || void 0 === ww ? {
        bytes: 0,
        alloc: Ww,
        w: vw,
        h: Ow,
        kind: ""
      } : "number" === typeof ww ? {
        bytes: Ww,
        alloc: 0,
        w: vw,
        h: Ow,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ww) ? {
        bytes: Ww,
        alloc: 0,
        w: vw,
        h: Ow,
        kind: ""
      } : hw(ww, Kw, ow, vw, Ow)
    }

    function uw(ww, dw, xw) {
      return {
        bytes: "number" === typeof ww ? ww : Aw(ww),
        alloc: 0,
        w: jw(dw),
        h: jw(xw),
        kind: "compressed"
      }
    }

    function rw(ww, dw, xw, sw) {
      return {
        bytes: Aw(ww, jw(xw), jw(sw)),
        alloc: dw,
        w: null,
        h: null,
        kind: ""
      }
    }
    class lw {
      constructor(ww, dw) {
        this.cols = ww, this.max = dw, this.rows = [], this.dropped = 0
      }
      push(ww) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ww), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function kw(ww, dw) {
      return ww.indexOf(dw)
    }

    function Qw(ww) {
      return Math.round(10 * ww) / 10
    }
    const Rw = 5e3,
      zw = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      ew = ["at", "key", "pipe"],
      Gw = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Fw = kw(Gw, "read"),
      Zw = kw(Gw, "statusMs"),
      Xw = kw(Gw, "drawnBefore"),
      Bw = kw(Gw, "firstDrawAt");
    class Lw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ww, this.frame = {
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
        }, this.ups = new lw(zw, Rw), this.pipes = new lw(ew, Rw), this.links = new lw(Gw, Rw), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ww) {
        return null === this.main || ww === this.main
      }
      takeFrame() {
        const ww = this.frame;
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
        }, ww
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
      install(ww) {
        const dw = (dw, xw) => {
          gw(ww, dw, ((ww, dw, sw) => (this.counted(ww) && xw(ww, dw), (0, Ow.h)(sw, ww, dw))))
        };
        gw(ww, "fenceSync", ((ww, dw, xw) => (this.main = ww, (0, Ow.h)(xw, ww, dw))));
        for (const xw of ["createTexture", "createBuffer"]) gw(ww, xw, ((ww, dw, xw) => {
          var sw;
          const Kw = (0, Ow.h)(xw, ww, dw),
            ow = null === (sw = window.bloxdRenderDebug) || void 0 === sw ? void 0 : sw.stallLabel;
          return null !== Kw && "object" === typeof Kw && ow && (this.labels.set(Kw, ow), this.labelled++), Kw
        }));
        dw("activeTexture", ((ww, dw) => {
          let [xw] = dw;
          this.unit = xw - vw.l.TEXTURE0
        })), dw("bindTexture", ((ww, dw) => {
          let [xw, sw] = dw;
          this.frame.binds++, this.textures.set(65536 * this.unit + xw, sw)
        }));
        for (const xw of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) dw(xw, ((ww, dw) => {
          this.frame.binds++;
          const sw = "bindBuffer" === xw ? dw[1] : dw[2];
          dw[0] === vw.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = sw : this.elements.set(this.vao, sw) : this.buffers.set(dw[0], sw)
        }));
        dw("bindVertexArray", ((ww, dw) => {
          let [xw] = dw;
          this.frame.binds++, this.vao = null !== xw && void 0 !== xw ? xw : null
        })), dw("bindSampler", (() => {
          this.frame.binds++
        })), dw("useProgram", ((ww, dw) => {
          let [xw] = dw;
          this.frame.binds++, this.program = null !== xw && void 0 !== xw ? xw : null
        })), dw("bindFramebuffer", ((ww, dw) => {
          let [xw, sw] = dw;
          if (this.frame.binds++, xw !== vw.l.FRAMEBUFFER && xw !== vw.l.DRAW_FRAMEBUFFER) return;
          const Kw = null !== sw && void 0 !== sw ? sw : null;
          var ow;
          Kw !== this.drawTarget && (null === (ow = this.onTargetSwitch) || void 0 === ow || ow.call(this, ww));
          this.drawTarget = Kw
        }));
        for (const xw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) dw(xw, (() => {
          this.draw()
        }));
        for (const xw of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) dw(xw, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        dw("flush", (() => {
          this.frame.flushes++
        }));
        for (const xw of ["readPixels", "getBufferSubData"]) dw(xw, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(dw), this.installUploads(ww), this.installLinks(ww, dw), gw(ww, "getExtension", ((ww, dw, xw) => {
          const sw = (0, Ow.h)(xw, ww, dw);
          return "WEBGL_multi_draw" === dw[0] && null !== sw && "object" === typeof sw && this.wrapMultiDraw(ww, sw), sw
        }))
      }
      draw() {
        var ww, dw;
        this.frame.draws++, this.pass.draws++;
        const xw = this.program;
        if (null === xw || this.drawn.has(xw)) return;
        this.drawn.add(xw), this.frame.newPipes++, this.pass.newPipes++;
        const sw = Qw(this.now()),
          Kw = this.programs.get(xw);
        null !== Kw && void 0 !== Kw && Kw.link && null === Kw.link[Bw] && (Kw.link[Bw] = sw), this.pipes.push([sw, null !== (ww = null === Kw || void 0 === Kw ? void 0 : Kw.name) && void 0 !== ww ? ww : "?", null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.id) && void 0 !== dw ? dw : 0])
      }
      wrapMultiDraw(ww, dw) {
        var xw = this;
        const sw = dw;
        if (!sw.bloxdStall) {
          sw.bloxdStall = !0;
          for (const Kw of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const ow = sw[Kw];
            "function" === typeof ow && (sw[Kw] = function() {
              xw.counted(ww) && xw.draw();
              for (var sw = arguments.length, Kw = new Array(sw), vw = 0; vw < sw; vw++) Kw[vw] = arguments[vw];
              return (0, Ow.h)(ow, dw, Kw)
            })
          }
        }
      }
      installAllocations(ww) {
        ww("texStorage2D", ((ww, dw) => {
          const [, xw, sw, Kw, ow] = dw;
          this.frame.allocBytes += aw(sw, xw, Kw, ow)
        })), ww("texStorage3D", ((ww, dw) => {
          const [, xw, sw, Kw, ow, vw] = dw;
          this.frame.allocBytes += aw(sw, xw, Kw, ow, vw)
        })), ww("renderbufferStorage", ((ww, dw) => {
          const [, xw, sw, Kw] = dw;
          this.frame.allocBytes += sw * Kw * iw(xw)
        })), ww("renderbufferStorageMultisample", ((ww, dw) => {
          const [, xw, sw, Kw, ow] = dw;
          this.frame.allocBytes += Math.max(1, xw) * Kw * ow * iw(sw)
        }))
      }
      installUploads(ww) {
        const dw = (dw, xw) => {
          gw(ww, dw, ((ww, sw, Kw) => {
            if (!this.counted(ww)) return (0, Ow.h)(Kw, ww, sw);
            const ow = this.now(),
              vw = (0, Ow.h)(Kw, ww, sw);
            return this.uploaded(dw, sw, xw(sw), ow, this.now() - ow), vw
          }))
        };
        dw("texImage2D", (ww => 6 === ww.length ? hw(ww[5], ww[3], ww[4]) : qw(ww[8], ww[3], ww[4], 1, ww[6], ww[7]))), dw("texSubImage2D", (ww => 7 === ww.length ? hw(ww[6], ww[4], ww[5]) : qw(ww[8], ww[4], ww[5], 1, ww[6], ww[7]))), dw("texImage3D", (ww => qw(ww[9], ww[3], ww[4], ww[5], ww[7], ww[8]))), dw("texSubImage3D", (ww => qw(ww[10], ww[5], ww[6], ww[7], ww[8], ww[9]))), dw("compressedTexImage2D", (ww => uw(ww[6], ww[3], ww[4]))), dw("compressedTexSubImage2D", (ww => uw(ww[7], ww[4], ww[5]))), dw("bufferData", (ww => "number" === typeof ww[1] ? rw(0, ww[1]) : rw(ww[1], 0, ww[3], ww[4]))), dw("bufferSubData", (ww => rw(ww[2], 0, ww[3], ww[4])))
      }
      uploaded(ww, dw, xw, sw, Kw) {
        if (this.frame.allocBytes += xw.alloc, 0 !== xw.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += xw.bytes, this.pass.upBytes += xw.bytes, xw.bytes >= 65536 || Kw >= 10) {
            const ow = this.tagOf(ww, dw[0]);
            this.ups.push([Qw(sw), ow, xw.kind ? `${ww}:${xw.kind}` : ww, xw.w, xw.h, xw.bytes, Qw(Kw)])
          }
          var ow;
          if (xw.bytes >= 1048576) null === (ow = this.onBigUpload) || void 0 === ow || ow.call(this)
        }
      }
      tagOf(ww, dw) {
        let xw;
        if (ww.startsWith("buffer")) xw = dw !== vw.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(dw) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ww = dw > vw.l.TEXTURE_CUBE_MAP && dw <= vw.l.TEXTURE_CUBE_MAP + 7 ? vw.l.TEXTURE_CUBE_MAP : dw;
          xw = this.textures.get(65536 * this.unit + ww)
        }
        return xw && this.labels.get(xw) || "?"
      }
      installLinks(ww, dw) {
        dw("shaderSource", ((ww, dw) => {
          let [xw, sw] = dw;
          "string" === typeof sw && this.sources.set(xw, sw)
        })), dw("attachShader", ((ww, dw) => {
          var xw;
          let [sw, Kw] = dw;
          const ow = null !== (xw = this.attached.get(sw)) && void 0 !== xw ? xw : [];
          ow.push(Kw), this.attached.set(sw, ow)
        })), dw("linkProgram", ((ww, dw) => {
          var xw;
          let [sw] = dw;
          const Kw = null !== (xw = this.programs.get(sw)) && void 0 !== xw ? xw : {
            id: this.nextProgram++,
            name: this.nameOf(sw),
            link: null
          };
          this.programs.set(sw, Kw), Kw.link && null === Kw.link[Fw] && this.linksPending--, Kw.link = [Kw.id, Kw.name, Qw(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Kw.link)
        })), gw(ww, "getProgramParameter", ((ww, dw, xw) => {
          var sw;
          const Kw = dw[1] === vw.l.LINK_STATUS && this.counted(ww) ? this.programs.get(dw[0]) : void 0;
          if (null !== (null === Kw || void 0 === Kw || null === (sw = Kw.link) || void 0 === sw ? void 0 : sw[Fw])) return (0, Ow.h)(xw, ww, dw);
          const ow = this.now(),
            Ww = (0, Ow.h)(xw, ww, dw),
            Sw = this.now(),
            Cw = Kw.link;
          return Cw[Fw] = Qw(Sw), Cw[Zw] = Qw(Sw - ow), Cw[Xw] = null === Cw[Bw] ? 0 : 1, this.linksPending--, Ww
        }))
      }
      nameOf(ww) {
        for (const Kw of null !== (dw = this.attached.get(ww)) && void 0 !== dw ? dw : []) {
          var dw, xw, sw;
          const ww = null === (xw = vw.D.exec(null !== (sw = this.sources.get(Kw)) && void 0 !== sw ? sw : "")) || void 0 === xw ? void 0 : xw[1];
          if (ww) return ww
        }
        return "?"
      }
    }

    function gw(ww, dw, xw) {
      (0, Ow.l)(ww, dw, (ww => function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        return xw(this, sw, ww)
      }))
    }
    const wd = 37143;
    class dd {
      constructor(ww) {
        this.fenceSync = ww, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ww, dw, xw) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const sw = this.fenceSync(ww);
        return null === sw ? (this.skipped++, !1) : (this.pending.push({
          gl: ww,
          sync: sw,
          row: dw,
          doneCol: xw
        }), !0)
      }
      poll(ww, dw) {
        if (0 === this.pending.length) return;
        this.polls++;
        const xw = null === dw || ww - dw > 8;
        let sw = 0;
        for (const Kw of this.pending) {
          if (Kw.gl.isContextLost()) {
            sw++;
            continue
          }
          const dw = Kw.gl.getSyncParameter(Kw.sync, 37140);
          if (37144 === dw) break;
          37145 === dw ? (Kw.row[Kw.doneCol] = Qw(ww), Kw.row[Kw.doneCol + 1] = xw ? 1 : 0, xw && this.lateDone++, Kw.gl.deleteSync(Kw.sync), sw++) : (Kw.row[Kw.doneCol + 1] = -1, sw++)
        }
        this.pending.splice(0, sw)
      }
      dropAll() {
        for (const ww of this.pending) ww.gl.isContextLost() || ww.gl.deleteSync(ww.sync);
        this.pending.length = 0
      }
    }

    function xd(ww) {
      return dw => {
        Reflect.apply(ww, dw, [])
      }
    }
    const sd = ["due", "ran", "n"];
    class Kd {
      constructor(ww, dw) {
        this.clock = ww, this.vI = dw, this.rows = new lw(sd, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.rb = () => {
          const ww = this.clock.now();
          this.keep(this.due, ww);
          const dw = this.lastRan;
          this.lastRan = ww, this.vI(ww, dw), ww >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ww) {
        this.stopAtMs = ww, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ww) {
        this.stopAtMs = ww
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.rb, 4)
      }
      keep(ww, dw) {
        const xw = dw - ww <= 2;
        if (xw && null !== this.run) return this.run[1] = Qw(dw), void this.run[2]++;
        const sw = [Qw(ww), Qw(dw), 1];
        this.run = this.rows.push(sw) && xw ? sw : null
      }
    }
    var od = xw(1767);
    const vd = 40,
      Od = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Wd = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Sd extends lw {
      constructor() {
        super(Od, 6e3), this.scriptCols = Wd, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Cd(ww) {
      const dw = String(null !== ww && void 0 !== ww ? ww : ""),
        xw = dw.search(/[?#]/);
      return (xw < 0 ? dw : dw.slice(0, xw)).slice(0, 300)
    }

    function Hd(ww) {
      const dw = String(null !== ww && void 0 !== ww ? ww : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(dw) ? Cd(dw) : dw).slice(0, 200)
    }

    function bd(ww) {
      return "number" === typeof ww ? Qw(ww) : null
    }

    function md() {
      const ww = new Sd;
      return ww.supported = null !== (0, od.b)("long-animation-frame", (dw => {
        ww.push(function(ww) {
          const dw = Array.from(ww.scripts);
          return [bd(ww.startTime), bd(ww.duration), bd(ww.blockingDuration), bd(ww.renderStart), bd(ww.styleAndLayoutStart), Math.max(0, dw.length - vd), dw.slice(0, vd).map((ww => {
            var dw, xw, sw, Kw;
            return [String(null !== (dw = ww.name) && void 0 !== dw ? dw : "").slice(0, 80), Hd(ww.invoker), String(null !== (xw = ww.invokerType) && void 0 !== xw ? xw : ""), Cd(ww.sourceURL), String(null !== (sw = ww.sourceFunctionName) && void 0 !== sw ? sw : "").slice(0, 120), null !== (Kw = ww.sourceCharPosition) && void 0 !== Kw ? Kw : null, bd(ww.startTime), bd(ww.executionStart), bd(ww.duration), bd(ww.forcedStyleAndLayoutDuration), bd(ww.pauseDuration)]
          }))]
        }(dw))
      })), ww
    }
    const Dd = 12e4,
      Yd = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      td = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      cd = kw(Yd, "sub"),
      Md = kw(Yd, "done"),
      nd = kw(td, "f"),
      Vd = kw(td, "done");
    class Id {
      constructor(ww, dw, xw, sw, Kw) {
        this.gl = ww, this.clock = xw, this.options = Kw, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.rb = (ww, dw) => {
          this.fences.poll(ww, dw), null !== this.until && ww >= this.until && this.endCapture()
        }, this.targetSwitch = ww => {
          if (null === this.until || ww !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const dw = this.gl.pass;
          if (dw.draws + dw.clears + dw.upBytes === 0 || ww.isContextLost()) return;
          const xw = [null, this.segsThisFrame.length, Qw(this.clock.now()), null, null, dw.draws, dw.newPipes, dw.upBytes];
          this.fences.put(ww, xw, Vd) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(xw), this.record.segs.push(xw))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new dd(dw), this.heartbeat = new Kd(xw, this.rb), ww.onTargetSwitch = this.targetSwitch, ww.onBigUpload = this.bigUpload;
        const ow = this.fences;
        this.record = {
          version: 1,
          segFences: Kw.segFences,
          get labelled() {
            return ww.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new lw(Yd, 12e3),
          segs: new lw(td, 4e4),
          ups: ww.ups,
          pipes: ww.pipes,
          links: ww.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return ow.polls
            },
            get lateN() {
              return ow.lateDone
            },
            get skipped() {
              return ow.skipped
            }
          },
          loaf: sw
        }
      }
      joined() {
        const ww = this.clock.now();
        this.record.joined.push(Qw(ww)), this.setUntil(ww + Dd), this.heartbeat.start(ww + Dd)
      }
      view() {
        const ww = this.clock.now();
        this.record.view = Qw(ww), this.framesSinceView = 0, null !== this.until && (this.setUntil(ww + 25e3), this.heartbeat.stopAt(ww + 25e3))
      }
      frame(ww, dw) {
        const xw = this.gl.takeFrame(),
          Kw = this.gl.main,
          ow = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const vw = ww.headerWord(sw.jb.FrameIndex);
        for (const sw of ow) sw[nd] = vw;
        if (null === this.until) return void this.gl.resetPass();
        const Ow = ww.headerWord(sw.jb.Pacing) & sw.Fb.AheadMask,
          Ww = [vw, Qw(dw), null, null, null, xw.draws, xw.binds, xw.newPipes, xw.upCalls];
        Ww.push(xw.upBytes, xw.allocBytes, xw.readbacks, this.gl.linksPending, Ow);
        if ((xw.draws + xw.clears + xw.upCalls + xw.binds > 0 || this.uploadOwed) && null !== Kw && !Kw.isContextLost()) {
          const ww = Qw(this.clock.now());
          this.fences.put(Kw, Ww, Md) && (Ww[cd] = ww, this.lastFenced = Ww, xw.flushes > 0 && this.options.flush(Kw))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Ww)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ww) {
        this.until = ww, this.record.until = Qw(ww)
      }
      watched() {
        if (null === this.watchedNow) {
          const ww = null !== this.framesSinceView && this.framesSinceView < 300,
            dw = this.lastFenced,
            xw = null === dw || void 0 === dw ? void 0 : dw[cd],
            sw = null !== dw && null === dw[Md] && "number" === typeof xw && this.clock.now() - xw >= 100;
          this.watchedNow = ww || sw
        }
        return this.watchedNow
      }
    }
    let Nd = null;

    function Pd() {
      if (null !== Nd) return Nd;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, ow.f)().stallLabels = "1";
      const ww = WebGL2RenderingContext.prototype,
        dw = (xw = ww.fenceSync, ww => Reflect.apply(xw, ww, [wd, 0]));
      var xw;
      const sw = {
          flush: xd(ww.flush),
          segFences: "0" !== (0, Kw.l)("stallSegs")
        },
        vw = new Lw;
      vw.install(ww);
      const Ow = {
        now: () => performance.now(),
        setTimeout: (ww, dw) => window.setTimeout(ww, dw),
        clearTimeout: ww => {
          window.clearTimeout(ww)
        }
      };
      return Nd = new Id(vw, dw, Ow, md(), sw), window.bloxdStall = Nd.record, Nd
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);