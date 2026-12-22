export const id = 75;
export const ids = [75];
export const modules = {
  7568: (kk, mk, Gk) => {
    Gk.d(mk, {
      D: () => Lk,
      E: () => lk,
      G: () => ck,
      K: () => gk,
      O: () => pk,
      c: () => Jk,
      e: () => dk,
      f: () => Zk,
      h: () => Qk,
      i: () => Xk,
      j: () => Hk,
      m: () => jk,
      p: () => Mk,
      q: () => hk,
      s: () => nk,
      u: () => Uk,
      w: () => xk,
      x: () => ek,
      y: () => qk,
      z: () => Ck
    });
    const Qk = {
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
      hk = "_vs2fs_location0";

    function ck(kk) {
      return kk.replace(`\nvec3 ${hk} = vec3(0);\n`, `\nout vec3 ${hk};\n`)
    }
    const xk = 0,
      Hk = 4,
      Jk = 6,
      dk = [0, 1, 2, 0, 2, 3],
      Zk = 2048,
      jk = 4,
      Mk = 256,
      nk = 64,
      ek = 268435456,
      Xk = 65536,
      Uk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const lk = [],
      pk = new WeakMap,
      qk = new WeakMap,
      Ck = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rk = 1;
    const Pk = new WeakMap;

    function Lk(kk) {
      if (null === kk) return 0;
      let mk = Pk.get(kk);
      return void 0 === mk && (mk = Rk++, Pk.set(kk, mk)), mk
    }
  },
  7571: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck,
      f: () => xk,
      h: () => Hk
    });
    var Qk = Gk(7574);
    const hk = 20,
      ck = 24,
      xk = Reflect.apply;

    function Hk(kk, mk, Gk) {
      if (!kk) return;
      const hk = kk[mk];
      if ("function" === typeof hk) {
        const ck = Gk(hk);
        kk[mk] = ck, (0, Qk.m)(ck, hk)
      }
    }
  },
  55353: (kk, mk, Gk) => {
    Gk.d(mk, {
      startStallDebug: () => Rm
    });
    var Qk = Gk(7791),
      hk = Gk(1612),
      ck = Gk(6911),
      xk = Gk(7568),
      Hk = Gk(7571);
    const Jk = 5121,
      dk = 5120,
      Zk = 5125,
      jk = 5124,
      Mk = 5126,
      nk = 32819,
      ek = 32820,
      Xk = 33635,
      Uk = 33640,
      gk = 35899,
      lk = 35902,
      pk = 34042,
      qk = 36269,
      Ck = 33319,
      Rk = 33320,
      Pk = 6410,
      Lk = 6407,
      ik = 36248,
      Ik = 6408,
      Tk = 36249,
      vk = new Map([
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

    function Sk(kk, mk) {
      switch (mk) {
        case nk:
        case ek:
        case Xk:
          return 2;
        case Uk:
        case gk:
        case lk:
        case pk:
          return 4;
        case qk:
          return 8
      }
      return (mk === Jk || mk === dk ? 1 : mk === Mk || mk === Zk || mk === jk ? 4 : 2) * function(kk) {
        switch (kk) {
          case Ck:
          case Rk:
          case Pk:
            return 2;
          case Lk:
          case ik:
            return 3;
          case Ik:
          case Tk:
            return 4;
          default:
            return 1
        }
      }(kk)
    }

    function uk(kk) {
      var mk;
      return null !== (mk = vk.get(kk)) && void 0 !== mk ? mk : 4
    }

    function Dk(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ck = 0;
      for (let xk = 0; xk < Math.max(1, mk); xk++) ck += Math.max(1, Gk >> xk) * Math.max(1, Qk >> xk) * hk;
      return ck * uk(kk)
    }

    function ak(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return kk.byteLength;
      if (!ArrayBuffer.isView(kk)) return 0;
      const Qk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        hk = kk.byteLength / Qk,
        ck = Gk > 0 ? Gk : hk - mk;
      return Math.max(0, ck) * Qk
    }

    function wk(kk) {
      return "number" === typeof kk ? kk : 0
    }

    function Ek(kk, mk, Gk, Qk, hk) {
      var ck, xk, Hk;
      const Jk = function(kk) {
          var mk, Gk, Qk, hk, ck, xk, Hk, Jk;
          if ("object" !== typeof kk || null === kk || ArrayBuffer.isView(kk)) return null;
          const dk = null !== (mk = null === (Gk = kk.constructor) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "image",
            Zk = kk,
            jk = null !== (Qk = null !== (hk = null !== (ck = Zk.naturalWidth) && void 0 !== ck ? ck : Zk.videoWidth) && void 0 !== hk ? hk : Zk.displayWidth) && void 0 !== Qk ? Qk : Zk.width,
            Mk = null !== (xk = null !== (Hk = null !== (Jk = Zk.naturalHeight) && void 0 !== Jk ? Jk : Zk.videoHeight) && void 0 !== Hk ? Hk : Zk.displayHeight) && void 0 !== xk ? xk : Zk.height;
          return "number" !== typeof jk || "number" !== typeof Mk ? null : {
            kind: dk,
            width: jk,
            height: Mk
          }
        }(kk),
        dk = "number" === typeof Qk ? Qk : null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.width) && void 0 !== ck ? ck : 0,
        Zk = "number" === typeof hk ? hk : null !== (xk = null === Jk || void 0 === Jk ? void 0 : Jk.height) && void 0 !== xk ? xk : 0;
      return {
        bytes: dk * Zk * Sk(wk(mk), wk(Gk)),
        alloc: 0,
        w: dk,
        h: Zk,
        kind: null !== (Hk = null === Jk || void 0 === Jk ? void 0 : Jk.kind) && void 0 !== Hk ? Hk : "image"
      }
    }

    function Yk(kk, mk, Gk, Qk, hk, ck) {
      const xk = wk(mk),
        Hk = wk(Gk),
        Jk = xk * Hk * Math.max(1, wk(Qk)) * Sk(wk(hk), wk(ck));
      return null === kk || void 0 === kk ? {
        bytes: 0,
        alloc: Jk,
        w: xk,
        h: Hk,
        kind: ""
      } : "number" === typeof kk ? {
        bytes: Jk,
        alloc: 0,
        w: xk,
        h: Hk,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(kk) ? {
        bytes: Jk,
        alloc: 0,
        w: xk,
        h: Hk,
        kind: ""
      } : Ek(kk, hk, ck, xk, Hk)
    }

    function Ok(kk, mk, Gk) {
      return {
        bytes: "number" === typeof kk ? kk : ak(kk),
        alloc: 0,
        w: wk(mk),
        h: wk(Gk),
        kind: "compressed"
      }
    }

    function Kk(kk, mk, Gk, Qk) {
      return {
        bytes: ak(kk, wk(Gk), wk(Qk)),
        alloc: mk,
        w: null,
        h: null,
        kind: ""
      }
    }
    class bk {
      constructor(kk, mk) {
        this.cols = kk, this.max = mk, this.rows = [], this.dropped = 0
      }
      push(kk) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(kk), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function tk(kk, mk) {
      return kk.indexOf(mk)
    }

    function Bk(kk) {
      return Math.round(10 * kk) / 10
    }
    const Nk = 5e3,
      Wk = ["at", "tag", "wj", "w", "h", "bytes", "callMs"],
      Vk = ["at", "key", "pipe"],
      zk = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ak = tk(zk, "read"),
      yk = tk(zk, "statusMs"),
      Fk = tk(zk, "drawnBefore"),
      fk = tk(zk, "firstDrawAt");
    class rk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = kk, this.frame = {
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
        }, this.ups = new bk(Wk, Nk), this.pipes = new bk(Vk, Nk), this.links = new bk(zk, Nk), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(kk) {
        return null === this.main || kk === this.main
      }
      takeFrame() {
        const kk = this.frame;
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
        }, kk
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
      install(kk) {
        const mk = (mk, Gk) => {
          sk(kk, mk, ((kk, mk, Qk) => (this.counted(kk) && Gk(kk, mk), (0, Hk.f)(Qk, kk, mk))))
        };
        sk(kk, "fenceSync", ((kk, mk, Gk) => (this.main = kk, (0, Hk.f)(Gk, kk, mk))));
        for (const Gk of ["createTexture", "createBuffer"]) sk(kk, Gk, ((kk, mk, Gk) => {
          var Qk;
          const hk = (0, Hk.f)(Gk, kk, mk),
            ck = null === (Qk = window.bloxdRenderDebug) || void 0 === Qk ? void 0 : Qk.stallLabel;
          return null !== hk && "object" === typeof hk && ck && (this.labels.set(hk, ck), this.labelled++), hk
        }));
        mk("activeTexture", ((kk, mk) => {
          let [Gk] = mk;
          this.unit = Gk - xk.h.TEXTURE0
        })), mk("bindTexture", ((kk, mk) => {
          let [Gk, Qk] = mk;
          this.frame.binds++, this.textures.set(65536 * this.unit + Gk, Qk)
        }));
        for (const Gk of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) mk(Gk, ((kk, mk) => {
          this.frame.binds++;
          const Qk = "bindBuffer" === Gk ? mk[1] : mk[2];
          mk[0] === xk.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Qk : this.elements.set(this.vao, Qk) : this.buffers.set(mk[0], Qk)
        }));
        mk("bindVertexArray", ((kk, mk) => {
          let [Gk] = mk;
          this.frame.binds++, this.vao = null !== Gk && void 0 !== Gk ? Gk : null
        })), mk("bindSampler", (() => {
          this.frame.binds++
        })), mk("useProgram", ((kk, mk) => {
          let [Gk] = mk;
          this.frame.binds++, this.program = null !== Gk && void 0 !== Gk ? Gk : null
        })), mk("bindFramebuffer", ((kk, mk) => {
          let [Gk, Qk] = mk;
          if (this.frame.binds++, Gk !== xk.h.FRAMEBUFFER && Gk !== xk.h.DRAW_FRAMEBUFFER) return;
          const hk = null !== Qk && void 0 !== Qk ? Qk : null;
          var ck;
          hk !== this.drawTarget && (null === (ck = this.onTargetSwitch) || void 0 === ck || ck.call(this, kk));
          this.drawTarget = hk
        }));
        for (const Gk of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) mk(Gk, (() => {
          this.draw()
        }));
        for (const Gk of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) mk(Gk, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        mk("flush", (() => {
          this.frame.flushes++
        }));
        for (const Gk of ["readPixels", "getBufferSubData"]) mk(Gk, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(mk), this.installUploads(kk), this.installLinks(kk, mk), sk(kk, "getExtension", ((kk, mk, Gk) => {
          const Qk = (0, Hk.f)(Gk, kk, mk);
          return "WEBGL_multi_draw" === mk[0] && null !== Qk && "object" === typeof Qk && this.wrapMultiDraw(kk, Qk), Qk
        }))
      }
      draw() {
        var kk, mk;
        this.frame.draws++, this.pass.draws++;
        const Gk = this.program;
        if (null === Gk || this.drawn.has(Gk)) return;
        this.drawn.add(Gk), this.frame.newPipes++, this.pass.newPipes++;
        const Qk = Bk(this.now()),
          hk = this.programs.get(Gk);
        null !== hk && void 0 !== hk && hk.link && null === hk.link[fk] && (hk.link[fk] = Qk), this.pipes.push([Qk, null !== (kk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== kk ? kk : "?", null !== (mk = null === hk || void 0 === hk ? void 0 : hk.id) && void 0 !== mk ? mk : 0])
      }
      wrapMultiDraw(kk, mk) {
        var Gk = this;
        const Qk = mk;
        if (!Qk.bloxdStall) {
          Qk.bloxdStall = !0;
          for (const hk of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const ck = Qk[hk];
            "function" === typeof ck && (Qk[hk] = function() {
              Gk.counted(kk) && Gk.draw();
              for (var Qk = arguments.length, hk = new Array(Qk), xk = 0; xk < Qk; xk++) hk[xk] = arguments[xk];
              return (0, Hk.f)(ck, mk, hk)
            })
          }
        }
      }
      installAllocations(kk) {
        kk("texStorage2D", ((kk, mk) => {
          const [, Gk, Qk, hk, ck] = mk;
          this.frame.allocBytes += Dk(Qk, Gk, hk, ck)
        })), kk("texStorage3D", ((kk, mk) => {
          const [, Gk, Qk, hk, ck, xk] = mk;
          this.frame.allocBytes += Dk(Qk, Gk, hk, ck, xk)
        })), kk("renderbufferStorage", ((kk, mk) => {
          const [, Gk, Qk, hk] = mk;
          this.frame.allocBytes += Qk * hk * uk(Gk)
        })), kk("renderbufferStorageMultisample", ((kk, mk) => {
          const [, Gk, Qk, hk, ck] = mk;
          this.frame.allocBytes += Math.max(1, Gk) * hk * ck * uk(Qk)
        }))
      }
      installUploads(kk) {
        const mk = (mk, Gk) => {
          sk(kk, mk, ((kk, Qk, hk) => {
            if (!this.counted(kk)) return (0, Hk.f)(hk, kk, Qk);
            const ck = this.now(),
              xk = (0, Hk.f)(hk, kk, Qk);
            return this.uploaded(mk, Qk, Gk(Qk), ck, this.now() - ck), xk
          }))
        };
        mk("texImage2D", (kk => 6 === kk.length ? Ek(kk[5], kk[3], kk[4]) : Yk(kk[8], kk[3], kk[4], 1, kk[6], kk[7]))), mk("texSubImage2D", (kk => 7 === kk.length ? Ek(kk[6], kk[4], kk[5]) : Yk(kk[8], kk[4], kk[5], 1, kk[6], kk[7]))), mk("texImage3D", (kk => Yk(kk[9], kk[3], kk[4], kk[5], kk[7], kk[8]))), mk("texSubImage3D", (kk => Yk(kk[10], kk[5], kk[6], kk[7], kk[8], kk[9]))), mk("compressedTexImage2D", (kk => Ok(kk[6], kk[3], kk[4]))), mk("compressedTexSubImage2D", (kk => Ok(kk[7], kk[4], kk[5]))), mk("bufferData", (kk => "number" === typeof kk[1] ? Kk(0, kk[1]) : Kk(kk[1], 0, kk[3], kk[4]))), mk("bufferSubData", (kk => Kk(kk[2], 0, kk[3], kk[4])))
      }
      uploaded(kk, mk, Gk, Qk, hk) {
        if (this.frame.allocBytes += Gk.alloc, 0 !== Gk.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Gk.bytes, this.pass.upBytes += Gk.bytes, Gk.bytes >= 65536 || hk >= 10) {
            const ck = this.tagOf(kk, mk[0]);
            this.ups.push([Bk(Qk), ck, Gk.kind ? `${kk}:${Gk.kind}` : kk, Gk.w, Gk.h, Gk.bytes, Bk(hk)])
          }
          var ck;
          if (Gk.bytes >= 1048576) null === (ck = this.onBigUpload) || void 0 === ck || ck.call(this)
        }
      }
      tagOf(kk, mk) {
        let Gk;
        if (kk.startsWith("buffer")) Gk = mk !== xk.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(mk) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const kk = mk > xk.h.TEXTURE_CUBE_MAP && mk <= xk.h.TEXTURE_CUBE_MAP + 7 ? xk.h.TEXTURE_CUBE_MAP : mk;
          Gk = this.textures.get(65536 * this.unit + kk)
        }
        return Gk && this.labels.get(Gk) || "?"
      }
      installLinks(kk, mk) {
        mk("shaderSource", ((kk, mk) => {
          let [Gk, Qk] = mk;
          "string" === typeof Qk && this.sources.set(Gk, Qk)
        })), mk("attachShader", ((kk, mk) => {
          var Gk;
          let [Qk, hk] = mk;
          const ck = null !== (Gk = this.attached.get(Qk)) && void 0 !== Gk ? Gk : [];
          ck.push(hk), this.attached.set(Qk, ck)
        })), mk("linkProgram", ((kk, mk) => {
          var Gk;
          let [Qk] = mk;
          const hk = null !== (Gk = this.programs.get(Qk)) && void 0 !== Gk ? Gk : {
            id: this.nextProgram++,
            name: this.nameOf(Qk),
            link: null
          };
          this.programs.set(Qk, hk), hk.link && null === hk.link[Ak] && this.linksPending--, hk.link = [hk.id, hk.name, Bk(this.now()), null, null, 0, null], this.linksPending++, this.links.push(hk.link)
        })), sk(kk, "getProgramParameter", ((kk, mk, Gk) => {
          var Qk;
          const hk = mk[1] === xk.h.LINK_STATUS && this.counted(kk) ? this.programs.get(mk[0]) : void 0;
          if (null !== (null === hk || void 0 === hk || null === (Qk = hk.link) || void 0 === Qk ? void 0 : Qk[Ak])) return (0, Hk.f)(Gk, kk, mk);
          const ck = this.now(),
            Jk = (0, Hk.f)(Gk, kk, mk),
            dk = this.now(),
            Zk = hk.link;
          return Zk[Ak] = Bk(dk), Zk[yk] = Bk(dk - ck), Zk[Fk] = null === Zk[fk] ? 0 : 1, this.linksPending--, Jk
        }))
      }
      nameOf(kk) {
        for (const hk of null !== (mk = this.attached.get(kk)) && void 0 !== mk ? mk : []) {
          var mk, Gk, Qk;
          const kk = null === (Gk = xk.u.exec(null !== (Qk = this.sources.get(hk)) && void 0 !== Qk ? Qk : "")) || void 0 === Gk ? void 0 : Gk[1];
          if (kk) return kk
        }
        return "?"
      }
    }

    function sk(kk, mk, Gk) {
      (0, Hk.h)(kk, mk, (kk => function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        return Gk(this, Qk, kk)
      }))
    }
    const km = 37143;
    class mm {
      constructor(kk) {
        this.fenceSync = kk, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(kk, mk, Gk) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Qk = this.fenceSync(kk);
        return null === Qk ? (this.skipped++, !1) : (this.pending.push({
          gl: kk,
          sync: Qk,
          row: mk,
          doneCol: Gk
        }), !0)
      }
      poll(kk, mk) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Gk = null === mk || kk - mk > 8;
        let Qk = 0;
        for (const hk of this.pending) {
          if (hk.gl.isContextLost()) {
            Qk++;
            continue
          }
          const mk = hk.gl.getSyncParameter(hk.sync, 37140);
          if (37144 === mk) break;
          37145 === mk ? (hk.row[hk.doneCol] = Bk(kk), hk.row[hk.doneCol + 1] = Gk ? 1 : 0, Gk && this.lateDone++, hk.gl.deleteSync(hk.sync), Qk++) : (hk.row[hk.doneCol + 1] = -1, Qk++)
        }
        this.pending.splice(0, Qk)
      }
      dropAll() {
        for (const kk of this.pending) kk.gl.isContextLost() || kk.gl.deleteSync(kk.sync);
        this.pending.length = 0
      }
    }

    function Gm(kk) {
      return mk => {
        Reflect.apply(kk, mk, [])
      }
    }
    const Qm = ["due", "ran", "n"];
    class hm {
      constructor(kk, mk) {
        this.clock = kk, this.pC = mk, this.rows = new bk(Qm, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kM = () => {
          const kk = this.clock.now();
          this.keep(this.due, kk);
          const mk = this.lastRan;
          this.lastRan = kk, this.pC(kk, mk), kk >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(kk) {
        this.stopAtMs = kk, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(kk) {
        this.stopAtMs = kk
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kM, 4)
      }
      keep(kk, mk) {
        const Gk = mk - kk <= 2;
        if (Gk && null !== this.run) return this.run[1] = Bk(mk), void this.run[2]++;
        const Qk = [Bk(kk), Bk(mk), 1];
        this.run = this.rows.push(Qk) && Gk ? Qk : null
      }
    }
    var cm = Gk(1636);
    const xm = 40,
      Hm = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Jm = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class dm extends bk {
      constructor() {
        super(Hm, 6e3), this.scriptCols = Jm, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Zm(kk) {
      const mk = String(null !== kk && void 0 !== kk ? kk : ""),
        Gk = mk.search(/[?#]/);
      return (Gk < 0 ? mk : mk.slice(0, Gk)).slice(0, 300)
    }

    function jm(kk) {
      const mk = String(null !== kk && void 0 !== kk ? kk : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(mk) ? Zm(mk) : mk).slice(0, 200)
    }

    function Mm(kk) {
      return "number" === typeof kk ? Bk(kk) : null
    }

    function nm() {
      const kk = new dm;
      return kk.supported = null !== (0, cm.e)("long-animation-frame", (mk => {
        kk.push(function(kk) {
          const mk = Array.from(kk.scripts);
          return [Mm(kk.startTime), Mm(kk.duration), Mm(kk.blockingDuration), Mm(kk.renderStart), Mm(kk.styleAndLayoutStart), Math.max(0, mk.length - xm), mk.slice(0, xm).map((kk => {
            var mk, Gk, Qk, hk;
            return [String(null !== (mk = kk.name) && void 0 !== mk ? mk : "").slice(0, 80), jm(kk.invoker), String(null !== (Gk = kk.invokerType) && void 0 !== Gk ? Gk : ""), Zm(kk.sourceURL), String(null !== (Qk = kk.sourceFunctionName) && void 0 !== Qk ? Qk : "").slice(0, 120), null !== (hk = kk.sourceCharPosition) && void 0 !== hk ? hk : null, Mm(kk.startTime), Mm(kk.executionStart), Mm(kk.duration), Mm(kk.forcedStyleAndLayoutDuration), Mm(kk.pauseDuration)]
          }))]
        }(mk))
      })), kk
    }
    const em = 12e4,
      Xm = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Um = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      gm = tk(Xm, "sub"),
      lm = tk(Xm, "done"),
      pm = tk(Um, "f"),
      qm = tk(Um, "done");
    class Cm {
      constructor(kk, mk, Gk, Qk, hk) {
        this.gl = kk, this.clock = Gk, this.options = hk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kM = (kk, mk) => {
          this.fences.poll(kk, mk), null !== this.until && kk >= this.until && this.endCapture()
        }, this.targetSwitch = kk => {
          if (null === this.until || kk !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const mk = this.gl.pass;
          if (mk.draws + mk.clears + mk.upBytes === 0 || kk.isContextLost()) return;
          const Gk = [null, this.segsThisFrame.length, Bk(this.clock.now()), null, null, mk.draws, mk.newPipes, mk.upBytes];
          this.fences.put(kk, Gk, qm) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Gk), this.record.segs.push(Gk))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new mm(mk), this.heartbeat = new hm(Gk, this.kM), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
        const ck = this.fences;
        this.record = {
          version: 1,
          segFences: hk.segFences,
          get labelled() {
            return kk.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new bk(Xm, 12e3),
          segs: new bk(Um, 4e4),
          ups: kk.ups,
          pipes: kk.pipes,
          links: kk.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return ck.polls
            },
            get lateN() {
              return ck.lateDone
            },
            get skipped() {
              return ck.skipped
            }
          },
          loaf: Qk
        }
      }
      joined() {
        const kk = this.clock.now();
        this.record.joined.push(Bk(kk)), this.setUntil(kk + em), this.heartbeat.start(kk + em)
      }
      view() {
        const kk = this.clock.now();
        this.record.view = Bk(kk), this.framesSinceView = 0, null !== this.until && (this.setUntil(kk + 25e3), this.heartbeat.stopAt(kk + 25e3))
      }
      frame(kk, mk) {
        const Gk = this.gl.takeFrame(),
          hk = this.gl.main,
          ck = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const xk = kk.headerWord(Qk.R.FrameIndex);
        for (const Qk of ck) Qk[pm] = xk;
        if (null === this.until) return void this.gl.resetPass();
        const Hk = kk.headerWord(Qk.R.Pacing) & Qk.hb.AheadMask,
          Jk = [xk, Bk(mk), null, null, null, Gk.draws, Gk.binds, Gk.newPipes, Gk.upCalls];
        Jk.push(Gk.upBytes, Gk.allocBytes, Gk.readbacks, this.gl.linksPending, Hk);
        if ((Gk.draws + Gk.clears + Gk.upCalls + Gk.binds > 0 || this.uploadOwed) && null !== hk && !hk.isContextLost()) {
          const kk = Bk(this.clock.now());
          this.fences.put(hk, Jk, lm) && (Jk[gm] = kk, this.lastFenced = Jk, Gk.flushes > 0 && this.options.flush(hk))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Jk)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(kk) {
        this.until = kk, this.record.until = Bk(kk)
      }
      watched() {
        if (null === this.watchedNow) {
          const kk = null !== this.framesSinceView && this.framesSinceView < 300,
            mk = this.lastFenced,
            Gk = null === mk || void 0 === mk ? void 0 : mk[gm],
            Qk = null !== mk && null === mk[lm] && "number" === typeof Gk && this.clock.now() - Gk >= 100;
          this.watchedNow = kk || Qk
        }
        return this.watchedNow
      }
    }
    let om = null;

    function Rm() {
      if (null !== om) return om;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, ck.h)().stallLabels = "1";
      const kk = WebGL2RenderingContext.prototype,
        mk = (Gk = kk.fenceSync, kk => Reflect.apply(Gk, kk, [km, 0]));
      var Gk;
      const Qk = {
          flush: Gm(kk.flush),
          segFences: "0" !== (0, hk.q)("stallSegs")
        },
        xk = new rk;
      xk.install(kk);
      const Hk = {
        now: () => performance.now(),
        setTimeout: (kk, mk) => window.setTimeout(kk, mk),
        clearTimeout: kk => {
          window.clearTimeout(kk)
        }
      };
      return om = new Cm(xk, mk, Hk, nm(), Qk), window.bloxdStall = om.record, om
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);