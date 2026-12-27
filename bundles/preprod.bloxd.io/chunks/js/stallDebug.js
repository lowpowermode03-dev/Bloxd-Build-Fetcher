export const id = 76;
export const ids = [76];
export const modules = {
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
  55922: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      startStallDebug: () => bf
    });
    var aZ = QZ(8385),
      sZ = QZ(2275),
      GZ = QZ(7422),
      pZ = QZ(8082),
      yZ = QZ(8090);
    const rZ = 5121,
      NZ = 5120,
      gZ = 5125,
      IZ = 5124,
      CZ = 5126,
      KZ = 32819,
      vZ = 32820,
      uZ = 33635,
      qZ = 33640,
      zZ = 35899,
      hZ = 35902,
      oZ = 34042,
      nZ = 36269,
      JZ = 33319,
      cZ = 33320,
      bZ = 6410,
      AZ = 6407,
      WZ = 36248,
      SZ = 6408,
      LZ = 36249,
      eZ = new Map([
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

    function MZ(ZZ, fZ) {
      switch (fZ) {
        case KZ:
        case vZ:
        case uZ:
          return 2;
        case qZ:
        case zZ:
        case hZ:
        case oZ:
          return 4;
        case nZ:
          return 8
      }
      return (fZ === rZ || fZ === NZ ? 1 : fZ === CZ || fZ === gZ || fZ === IZ ? 4 : 2) * function(ZZ) {
        switch (ZZ) {
          case JZ:
          case cZ:
          case bZ:
            return 2;
          case AZ:
          case WZ:
            return 3;
          case SZ:
          case LZ:
            return 4;
          default:
            return 1
        }
      }(ZZ)
    }

    function XZ(ZZ) {
      var fZ;
      return null !== (fZ = eZ.get(ZZ)) && void 0 !== fZ ? fZ : 4
    }

    function dZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        GZ = 0;
      for (let pZ = 0; pZ < Math.max(1, fZ); pZ++) GZ += Math.max(1, QZ >> pZ) * Math.max(1, aZ >> pZ) * sZ;
      return GZ * XZ(ZZ)
    }

    function EZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ZZ instanceof ArrayBuffer) return ZZ.byteLength;
      if (!ArrayBuffer.isView(ZZ)) return 0;
      const aZ = "BYTES_PER_ELEMENT" in ZZ ? ZZ.BYTES_PER_ELEMENT : 1,
        sZ = ZZ.byteLength / aZ,
        GZ = QZ > 0 ? QZ : sZ - fZ;
      return Math.max(0, GZ) * aZ
    }

    function tZ(ZZ) {
      return "number" === typeof ZZ ? ZZ : 0
    }

    function iZ(ZZ, fZ, QZ, aZ, sZ) {
      var GZ, pZ, yZ;
      const rZ = function(ZZ) {
          var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ;
          if ("object" !== typeof ZZ || null === ZZ || ArrayBuffer.isView(ZZ)) return null;
          const NZ = null !== (fZ = null === (QZ = ZZ.constructor) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "image",
            gZ = ZZ,
            IZ = null !== (aZ = null !== (sZ = null !== (GZ = gZ.naturalWidth) && void 0 !== GZ ? GZ : gZ.videoWidth) && void 0 !== sZ ? sZ : gZ.displayWidth) && void 0 !== aZ ? aZ : gZ.width,
            CZ = null !== (pZ = null !== (yZ = null !== (rZ = gZ.naturalHeight) && void 0 !== rZ ? rZ : gZ.videoHeight) && void 0 !== yZ ? yZ : gZ.displayHeight) && void 0 !== pZ ? pZ : gZ.height;
          return "number" !== typeof IZ || "number" !== typeof CZ ? null : {
            kind: NZ,
            width: IZ,
            height: CZ
          }
        }(ZZ),
        NZ = "number" === typeof aZ ? aZ : null !== (GZ = null === rZ || void 0 === rZ ? void 0 : rZ.width) && void 0 !== GZ ? GZ : 0,
        gZ = "number" === typeof sZ ? sZ : null !== (pZ = null === rZ || void 0 === rZ ? void 0 : rZ.height) && void 0 !== pZ ? pZ : 0;
      return {
        bytes: NZ * gZ * MZ(tZ(fZ), tZ(QZ)),
        alloc: 0,
        w: NZ,
        h: gZ,
        kind: null !== (yZ = null === rZ || void 0 === rZ ? void 0 : rZ.kind) && void 0 !== yZ ? yZ : "image"
      }
    }

    function HZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = tZ(fZ),
        yZ = tZ(QZ),
        rZ = pZ * yZ * Math.max(1, tZ(aZ)) * MZ(tZ(sZ), tZ(GZ));
      return null === ZZ || void 0 === ZZ ? {
        bytes: 0,
        alloc: rZ,
        w: pZ,
        h: yZ,
        kind: ""
      } : "number" === typeof ZZ ? {
        bytes: rZ,
        alloc: 0,
        w: pZ,
        h: yZ,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ZZ) ? {
        bytes: rZ,
        alloc: 0,
        w: pZ,
        h: yZ,
        kind: ""
      } : iZ(ZZ, sZ, GZ, pZ, yZ)
    }

    function PZ(ZZ, fZ, QZ) {
      return {
        bytes: "number" === typeof ZZ ? ZZ : EZ(ZZ),
        alloc: 0,
        w: tZ(fZ),
        h: tZ(QZ),
        kind: "compressed"
      }
    }

    function UZ(ZZ, fZ, QZ, aZ) {
      return {
        bytes: EZ(ZZ, tZ(QZ), tZ(aZ)),
        alloc: fZ,
        w: null,
        h: null,
        kind: ""
      }
    }
    class kZ {
      constructor(ZZ, fZ) {
        this.cols = ZZ, this.max = fZ, this.rows = [], this.dropped = 0
      }
      push(ZZ) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ZZ), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function VZ(ZZ, fZ) {
      return ZZ.indexOf(fZ)
    }

    function DZ(ZZ) {
      return Math.round(10 * ZZ) / 10
    }
    const YZ = 5e3,
      OZ = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      FZ = ["at", "key", "pipe"],
      TZ = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      RZ = VZ(TZ, "read"),
      mZ = VZ(TZ, "statusMs"),
      lZ = VZ(TZ, "drawnBefore"),
      xZ = VZ(TZ, "firstDrawAt");
    class wZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ZZ, this.frame = {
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
        }, this.ups = new kZ(OZ, YZ), this.pipes = new kZ(FZ, YZ), this.links = new kZ(TZ, YZ), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ZZ) {
        return null === this.main || ZZ === this.main
      }
      takeFrame() {
        const ZZ = this.frame;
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
        }, ZZ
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
      install(ZZ) {
        const fZ = (fZ, QZ) => {
          jZ(ZZ, fZ, ((ZZ, fZ, aZ) => (this.counted(ZZ) && QZ(ZZ, fZ), (0, yZ.e)(aZ, ZZ, fZ))))
        };
        jZ(ZZ, "fenceSync", ((ZZ, fZ, QZ) => (this.main = ZZ, (0, yZ.e)(QZ, ZZ, fZ))));
        for (const QZ of ["createTexture", "createBuffer"]) jZ(ZZ, QZ, ((ZZ, fZ, QZ) => {
          var aZ;
          const sZ = (0, yZ.e)(QZ, ZZ, fZ),
            GZ = null === (aZ = window.bloxdRenderDebug) || void 0 === aZ ? void 0 : aZ.stallLabel;
          return null !== sZ && "object" === typeof sZ && GZ && (this.labels.set(sZ, GZ), this.labelled++), sZ
        }));
        fZ("activeTexture", ((ZZ, fZ) => {
          let [QZ] = fZ;
          this.unit = QZ - pZ.n.TEXTURE0
        })), fZ("bindTexture", ((ZZ, fZ) => {
          let [QZ, aZ] = fZ;
          this.frame.binds++, this.textures.set(65536 * this.unit + QZ, aZ)
        }));
        for (const QZ of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) fZ(QZ, ((ZZ, fZ) => {
          this.frame.binds++;
          const aZ = "bindBuffer" === QZ ? fZ[1] : fZ[2];
          fZ[0] === pZ.n.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = aZ : this.elements.set(this.vao, aZ) : this.buffers.set(fZ[0], aZ)
        }));
        fZ("bindVertexArray", ((ZZ, fZ) => {
          let [QZ] = fZ;
          this.frame.binds++, this.vao = null !== QZ && void 0 !== QZ ? QZ : null
        })), fZ("bindSampler", (() => {
          this.frame.binds++
        })), fZ("useProgram", ((ZZ, fZ) => {
          let [QZ] = fZ;
          this.frame.binds++, this.program = null !== QZ && void 0 !== QZ ? QZ : null
        })), fZ("bindFramebuffer", ((ZZ, fZ) => {
          let [QZ, aZ] = fZ;
          if (this.frame.binds++, QZ !== pZ.n.FRAMEBUFFER && QZ !== pZ.n.DRAW_FRAMEBUFFER) return;
          const sZ = null !== aZ && void 0 !== aZ ? aZ : null;
          var GZ;
          sZ !== this.drawTarget && (null === (GZ = this.onTargetSwitch) || void 0 === GZ || GZ.call(this, ZZ));
          this.drawTarget = sZ
        }));
        for (const QZ of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) fZ(QZ, (() => {
          this.draw()
        }));
        for (const QZ of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) fZ(QZ, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        fZ("flush", (() => {
          this.frame.flushes++
        }));
        for (const QZ of ["readPixels", "getBufferSubData"]) fZ(QZ, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(fZ), this.installUploads(ZZ), this.installLinks(ZZ, fZ), jZ(ZZ, "getExtension", ((ZZ, fZ, QZ) => {
          const aZ = (0, yZ.e)(QZ, ZZ, fZ);
          return "WEBGL_multi_draw" === fZ[0] && null !== aZ && "object" === typeof aZ && this.wrapMultiDraw(ZZ, aZ), aZ
        }))
      }
      draw() {
        var ZZ, fZ;
        this.frame.draws++, this.pass.draws++;
        const QZ = this.program;
        if (null === QZ || this.drawn.has(QZ)) return;
        this.drawn.add(QZ), this.frame.newPipes++, this.pass.newPipes++;
        const aZ = DZ(this.now()),
          sZ = this.programs.get(QZ);
        null !== sZ && void 0 !== sZ && sZ.link && null === sZ.link[xZ] && (sZ.link[xZ] = aZ), this.pipes.push([aZ, null !== (ZZ = null === sZ || void 0 === sZ ? void 0 : sZ.name) && void 0 !== ZZ ? ZZ : "?", null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.id) && void 0 !== fZ ? fZ : 0])
      }
      wrapMultiDraw(ZZ, fZ) {
        var QZ = this;
        const aZ = fZ;
        if (!aZ.bloxdStall) {
          aZ.bloxdStall = !0;
          for (const sZ of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const GZ = aZ[sZ];
            "function" === typeof GZ && (aZ[sZ] = function() {
              QZ.counted(ZZ) && QZ.draw();
              for (var aZ = arguments.length, sZ = new Array(aZ), pZ = 0; pZ < aZ; pZ++) sZ[pZ] = arguments[pZ];
              return (0, yZ.e)(GZ, fZ, sZ)
            })
          }
        }
      }
      installAllocations(ZZ) {
        ZZ("texStorage2D", ((ZZ, fZ) => {
          const [, QZ, aZ, sZ, GZ] = fZ;
          this.frame.allocBytes += dZ(aZ, QZ, sZ, GZ)
        })), ZZ("texStorage3D", ((ZZ, fZ) => {
          const [, QZ, aZ, sZ, GZ, pZ] = fZ;
          this.frame.allocBytes += dZ(aZ, QZ, sZ, GZ, pZ)
        })), ZZ("renderbufferStorage", ((ZZ, fZ) => {
          const [, QZ, aZ, sZ] = fZ;
          this.frame.allocBytes += aZ * sZ * XZ(QZ)
        })), ZZ("renderbufferStorageMultisample", ((ZZ, fZ) => {
          const [, QZ, aZ, sZ, GZ] = fZ;
          this.frame.allocBytes += Math.max(1, QZ) * sZ * GZ * XZ(aZ)
        }))
      }
      installUploads(ZZ) {
        const fZ = (fZ, QZ) => {
          jZ(ZZ, fZ, ((ZZ, aZ, sZ) => {
            if (!this.counted(ZZ)) return (0, yZ.e)(sZ, ZZ, aZ);
            const GZ = this.now(),
              pZ = (0, yZ.e)(sZ, ZZ, aZ);
            return this.uploaded(fZ, aZ, QZ(aZ), GZ, this.now() - GZ), pZ
          }))
        };
        fZ("texImage2D", (ZZ => 6 === ZZ.length ? iZ(ZZ[5], ZZ[3], ZZ[4]) : HZ(ZZ[8], ZZ[3], ZZ[4], 1, ZZ[6], ZZ[7]))), fZ("texSubImage2D", (ZZ => 7 === ZZ.length ? iZ(ZZ[6], ZZ[4], ZZ[5]) : HZ(ZZ[8], ZZ[4], ZZ[5], 1, ZZ[6], ZZ[7]))), fZ("texImage3D", (ZZ => HZ(ZZ[9], ZZ[3], ZZ[4], ZZ[5], ZZ[7], ZZ[8]))), fZ("texSubImage3D", (ZZ => HZ(ZZ[10], ZZ[5], ZZ[6], ZZ[7], ZZ[8], ZZ[9]))), fZ("compressedTexImage2D", (ZZ => PZ(ZZ[6], ZZ[3], ZZ[4]))), fZ("compressedTexSubImage2D", (ZZ => PZ(ZZ[7], ZZ[4], ZZ[5]))), fZ("bufferData", (ZZ => "number" === typeof ZZ[1] ? UZ(0, ZZ[1]) : UZ(ZZ[1], 0, ZZ[3], ZZ[4]))), fZ("bufferSubData", (ZZ => UZ(ZZ[2], 0, ZZ[3], ZZ[4])))
      }
      uploaded(ZZ, fZ, QZ, aZ, sZ) {
        if (this.frame.allocBytes += QZ.alloc, 0 !== QZ.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += QZ.bytes, this.pass.upBytes += QZ.bytes, QZ.bytes >= 65536 || sZ >= 10) {
            const GZ = this.tagOf(ZZ, fZ[0]);
            this.ups.push([DZ(aZ), GZ, QZ.kind ? `${ZZ}:${QZ.kind}` : ZZ, QZ.w, QZ.h, QZ.bytes, DZ(sZ)])
          }
          var GZ;
          if (QZ.bytes >= 1048576) null === (GZ = this.onBigUpload) || void 0 === GZ || GZ.call(this)
        }
      }
      tagOf(ZZ, fZ) {
        let QZ;
        if (ZZ.startsWith("buffer")) QZ = fZ !== pZ.n.ELEMENT_ARRAY_BUFFER ? this.buffers.get(fZ) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ZZ = fZ > pZ.n.TEXTURE_CUBE_MAP && fZ <= pZ.n.TEXTURE_CUBE_MAP + 7 ? pZ.n.TEXTURE_CUBE_MAP : fZ;
          QZ = this.textures.get(65536 * this.unit + ZZ)
        }
        return QZ && this.labels.get(QZ) || "?"
      }
      installLinks(ZZ, fZ) {
        fZ("shaderSource", ((ZZ, fZ) => {
          let [QZ, aZ] = fZ;
          "string" === typeof aZ && this.sources.set(QZ, aZ)
        })), fZ("attachShader", ((ZZ, fZ) => {
          var QZ;
          let [aZ, sZ] = fZ;
          const GZ = null !== (QZ = this.attached.get(aZ)) && void 0 !== QZ ? QZ : [];
          GZ.push(sZ), this.attached.set(aZ, GZ)
        })), fZ("linkProgram", ((ZZ, fZ) => {
          var QZ;
          let [aZ] = fZ;
          const sZ = null !== (QZ = this.programs.get(aZ)) && void 0 !== QZ ? QZ : {
            id: this.nextProgram++,
            name: this.nameOf(aZ),
            link: null
          };
          this.programs.set(aZ, sZ), sZ.link && null === sZ.link[RZ] && this.linksPending--, sZ.link = [sZ.id, sZ.name, DZ(this.now()), null, null, 0, null], this.linksPending++, this.links.push(sZ.link)
        })), jZ(ZZ, "getProgramParameter", ((ZZ, fZ, QZ) => {
          var aZ;
          const sZ = fZ[1] === pZ.n.LINK_STATUS && this.counted(ZZ) ? this.programs.get(fZ[0]) : void 0;
          if (null !== (null === sZ || void 0 === sZ || null === (aZ = sZ.link) || void 0 === aZ ? void 0 : aZ[RZ])) return (0, yZ.e)(QZ, ZZ, fZ);
          const GZ = this.now(),
            rZ = (0, yZ.e)(QZ, ZZ, fZ),
            NZ = this.now(),
            gZ = sZ.link;
          return gZ[RZ] = DZ(NZ), gZ[mZ] = DZ(NZ - GZ), gZ[lZ] = null === gZ[xZ] ? 0 : 1, this.linksPending--, rZ
        }))
      }
      nameOf(ZZ) {
        for (const sZ of null !== (fZ = this.attached.get(ZZ)) && void 0 !== fZ ? fZ : []) {
          var fZ, QZ, aZ;
          const ZZ = null === (QZ = pZ.D.exec(null !== (aZ = this.sources.get(sZ)) && void 0 !== aZ ? aZ : "")) || void 0 === QZ ? void 0 : QZ[1];
          if (ZZ) return ZZ
        }
        return "?"
      }
    }

    function jZ(ZZ, fZ, QZ) {
      (0, yZ.h)(ZZ, fZ, (ZZ => function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        return QZ(this, aZ, ZZ)
      }))
    }
    const BZ = 37143;
    class Zf {
      constructor(ZZ) {
        this.fenceSync = ZZ, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ZZ, fZ, QZ) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const aZ = this.fenceSync(ZZ);
        return null === aZ ? (this.skipped++, !1) : (this.pending.push({
          gl: ZZ,
          sync: aZ,
          row: fZ,
          doneCol: QZ
        }), !0)
      }
      poll(ZZ, fZ) {
        if (0 === this.pending.length) return;
        this.polls++;
        const QZ = null === fZ || ZZ - fZ > 8;
        let aZ = 0;
        for (const sZ of this.pending) {
          if (sZ.gl.isContextLost()) {
            aZ++;
            continue
          }
          const fZ = sZ.gl.getSyncParameter(sZ.sync, 37140);
          if (37144 === fZ) break;
          37145 === fZ ? (sZ.row[sZ.doneCol] = DZ(ZZ), sZ.row[sZ.doneCol + 1] = QZ ? 1 : 0, QZ && this.lateDone++, sZ.gl.deleteSync(sZ.sync), aZ++) : (sZ.row[sZ.doneCol + 1] = -1, aZ++)
        }
        this.pending.splice(0, aZ)
      }
      dropAll() {
        for (const ZZ of this.pending) ZZ.gl.isContextLost() || ZZ.gl.deleteSync(ZZ.sync);
        this.pending.length = 0
      }
    }

    function ff(ZZ) {
      return fZ => {
        Reflect.apply(ZZ, fZ, [])
      }
    }
    const Qf = ["due", "ran", "n"];
    class af {
      constructor(ZZ, fZ) {
        this.clock = ZZ, this.zW = fZ, this.rows = new kZ(Qf, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.oC = () => {
          const ZZ = this.clock.now();
          this.keep(this.due, ZZ);
          const fZ = this.lastRan;
          this.lastRan = ZZ, this.zW(ZZ, fZ), ZZ >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ZZ) {
        this.stopAtMs = ZZ, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ZZ) {
        this.stopAtMs = ZZ
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.oC, 4)
      }
      keep(ZZ, fZ) {
        const QZ = fZ - ZZ <= 2;
        if (QZ && null !== this.run) return this.run[1] = DZ(fZ), void this.run[2]++;
        const aZ = [DZ(ZZ), DZ(fZ), 1];
        this.run = this.rows.push(aZ) && QZ ? aZ : null
      }
    }
    var sf = QZ(1683);
    const Gf = 40,
      pf = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      yf = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class rf extends kZ {
      constructor() {
        super(pf, 6e3), this.scriptCols = yf, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Nf(ZZ) {
      const fZ = String(null !== ZZ && void 0 !== ZZ ? ZZ : ""),
        QZ = fZ.search(/[?#]/);
      return (QZ < 0 ? fZ : fZ.slice(0, QZ)).slice(0, 300)
    }

    function gf(ZZ) {
      const fZ = String(null !== ZZ && void 0 !== ZZ ? ZZ : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(fZ) ? Nf(fZ) : fZ).slice(0, 200)
    }

    function If(ZZ) {
      return "number" === typeof ZZ ? DZ(ZZ) : null
    }

    function Cf() {
      const ZZ = new rf;
      return ZZ.supported = null !== (0, sf.d)("long-animation-frame", (fZ => {
        ZZ.push(function(ZZ) {
          const fZ = Array.from(ZZ.scripts);
          return [If(ZZ.startTime), If(ZZ.duration), If(ZZ.blockingDuration), If(ZZ.renderStart), If(ZZ.styleAndLayoutStart), Math.max(0, fZ.length - Gf), fZ.slice(0, Gf).map((ZZ => {
            var fZ, QZ, aZ, sZ;
            return [String(null !== (fZ = ZZ.name) && void 0 !== fZ ? fZ : "").slice(0, 80), gf(ZZ.invoker), String(null !== (QZ = ZZ.invokerType) && void 0 !== QZ ? QZ : ""), Nf(ZZ.sourceURL), String(null !== (aZ = ZZ.sourceFunctionName) && void 0 !== aZ ? aZ : "").slice(0, 120), null !== (sZ = ZZ.sourceCharPosition) && void 0 !== sZ ? sZ : null, If(ZZ.startTime), If(ZZ.executionStart), If(ZZ.duration), If(ZZ.forcedStyleAndLayoutDuration), If(ZZ.pauseDuration)]
          }))]
        }(fZ))
      })), ZZ
    }
    const Kf = 12e4,
      vf = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      uf = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      qf = VZ(vf, "sub"),
      zf = VZ(vf, "done"),
      hf = VZ(uf, "f"),
      of = VZ(uf, "done");
    class nf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.gl = ZZ, this.clock = QZ, this.options = sZ, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.oC = (ZZ, fZ) => {
          this.fences.poll(ZZ, fZ), null !== this.until && ZZ >= this.until && this.endCapture()
        }, this.targetSwitch = ZZ => {
          if (null === this.until || ZZ !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const fZ = this.gl.pass;
          if (fZ.draws + fZ.clears + fZ.upBytes === 0 || ZZ.isContextLost()) return;
          const QZ = [null, this.segsThisFrame.length, DZ(this.clock.now()), null, null, fZ.draws, fZ.newPipes, fZ.upBytes];
          this.fences.put(ZZ, QZ, of) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(QZ), this.record.segs.push(QZ))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Zf(fZ), this.heartbeat = new af(QZ, this.oC), ZZ.onTargetSwitch = this.targetSwitch, ZZ.onBigUpload = this.bigUpload;
        const GZ = this.fences;
        this.record = {
          version: 1,
          segFences: sZ.segFences,
          get labelled() {
            return ZZ.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new kZ(vf, 12e3),
          segs: new kZ(uf, 4e4),
          ups: ZZ.ups,
          pipes: ZZ.pipes,
          links: ZZ.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return GZ.polls
            },
            get lateN() {
              return GZ.lateDone
            },
            get skipped() {
              return GZ.skipped
            }
          },
          loaf: aZ
        }
      }
      joined() {
        const ZZ = this.clock.now();
        this.record.joined.push(DZ(ZZ)), this.setUntil(ZZ + Kf), this.heartbeat.start(ZZ + Kf)
      }
      view() {
        const ZZ = this.clock.now();
        this.record.view = DZ(ZZ), this.framesSinceView = 0, null !== this.until && (this.setUntil(ZZ + 25e3), this.heartbeat.stopAt(ZZ + 25e3))
      }
      frame(ZZ, fZ) {
        const QZ = this.gl.takeFrame(),
          sZ = this.gl.main,
          GZ = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const pZ = ZZ.headerWord(aZ.fb.FrameIndex);
        for (const aZ of GZ) aZ[hf] = pZ;
        if (null === this.until) return void this.gl.resetPass();
        const yZ = ZZ.headerWord(aZ.fb.Pacing) & aZ.wb.AheadMask,
          rZ = [pZ, DZ(fZ), null, null, null, QZ.draws, QZ.binds, QZ.newPipes, QZ.upCalls];
        rZ.push(QZ.upBytes, QZ.allocBytes, QZ.readbacks, this.gl.linksPending, yZ);
        if ((QZ.draws + QZ.clears + QZ.upCalls + QZ.binds > 0 || this.uploadOwed) && null !== sZ && !sZ.isContextLost()) {
          const ZZ = DZ(this.clock.now());
          this.fences.put(sZ, rZ, zf) && (rZ[qf] = ZZ, this.lastFenced = rZ, QZ.flushes > 0 && this.options.flush(sZ))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(rZ)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ZZ) {
        this.until = ZZ, this.record.until = DZ(ZZ)
      }
      watched() {
        if (null === this.watchedNow) {
          const ZZ = null !== this.framesSinceView && this.framesSinceView < 300,
            fZ = this.lastFenced,
            QZ = null === fZ || void 0 === fZ ? void 0 : fZ[qf],
            aZ = null !== fZ && null === fZ[zf] && "number" === typeof QZ && this.clock.now() - QZ >= 100;
          this.watchedNow = ZZ || aZ
        }
        return this.watchedNow
      }
    }
    let Jf = null;

    function bf() {
      if (null !== Jf) return Jf;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, GZ.d)().stallLabels = "1";
      const ZZ = WebGL2RenderingContext.prototype,
        fZ = (QZ = ZZ.fenceSync, ZZ => Reflect.apply(QZ, ZZ, [BZ, 0]));
      var QZ;
      const aZ = {
          flush: ff(ZZ.flush),
          segFences: "0" !== (0, sZ.k)("stallSegs")
        },
        pZ = new wZ;
      pZ.install(ZZ);
      const yZ = {
        now: () => performance.now(),
        setTimeout: (ZZ, fZ) => window.setTimeout(ZZ, fZ),
        clearTimeout: ZZ => {
          window.clearTimeout(ZZ)
        }
      };
      return Jf = new nf(pZ, fZ, yZ, Cf(), aZ), window.bloxdStall = Jf.record, Jf
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);