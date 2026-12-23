export const id = 75;
export const ids = [75];
export const modules = {
  7660: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => eV,
      D: () => fV,
      H: () => jV,
      I: () => oV,
      K: () => OV,
      N: () => AV,
      R: () => YV,
      V: () => lV,
      W: () => gV,
      Z: () => wV,
      d: () => yV,
      h: () => IV,
      i: () => dV,
      j: () => kV,
      l: () => RV,
      n: () => KV,
      q: () => XV,
      t: () => MV,
      w: () => iV,
      z: () => LV
    });
    const kV = {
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
      iV = "_vs2fs_location0";

    function lV(VV) {
      return VV.replace(`\nvec3 ${iV} = vec3(0);\n`, `\nout vec3 ${iV};\n`)
    }
    const fV = 0,
      KV = 4,
      yV = 6,
      IV = [0, 1, 2, 0, 2, 3],
      dV = 2048,
      XV = 4,
      MV = 256,
      LV = 64,
      jV = 268435456,
      RV = 65536,
      eV = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gV(VV) {
      return null === VV.name ? `#${VV.id}` : `#${VV.id} ${VV.name}`
    }
    const YV = [],
      wV = new WeakMap,
      oV = new WeakMap,
      OV = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let tV = 1;
    const qV = new WeakMap;

    function AV(VV) {
      if (null === VV) return 0;
      let GV = qV.get(VV);
      return void 0 === GV && (GV = tV++, qV.set(VV, GV)), GV
    }
  },
  7668: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      g: () => lV,
      h: () => fV,
      k: () => KV
    });
    var kV = FV(7670);
    const iV = 20,
      lV = 24,
      fV = Reflect.apply;

    function KV(VV, GV, FV) {
      if (!VV) return;
      const iV = VV[GV];
      if ("function" === typeof iV) {
        const lV = FV(iV);
        VV[GV] = lV, (0, kV.h)(lV, iV)
      }
    }
  },
  55229: (VV, GV, FV) => {
    FV.d(GV, {
      startStallDebug: () => tG
    });
    var kV = FV(7867),
      iV = FV(1754),
      lV = FV(6982),
      fV = FV(7660),
      KV = FV(7668);
    const yV = 5121,
      IV = 5120,
      dV = 5125,
      XV = 5124,
      MV = 5126,
      LV = 32819,
      jV = 32820,
      RV = 33635,
      eV = 33640,
      gV = 35899,
      YV = 35902,
      wV = 34042,
      oV = 36269,
      OV = 33319,
      tV = 33320,
      qV = 6410,
      AV = 6407,
      TV = 36248,
      cV = 6408,
      pV = 36249,
      aV = new Map([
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

    function BV(VV, GV) {
      switch (GV) {
        case LV:
        case jV:
        case RV:
          return 2;
        case eV:
        case gV:
        case YV:
        case wV:
          return 4;
        case oV:
          return 8
      }
      return (GV === yV || GV === IV ? 1 : GV === MV || GV === dV || GV === XV ? 4 : 2) * function(VV) {
        switch (VV) {
          case OV:
          case tV:
          case qV:
            return 2;
          case AV:
          case TV:
            return 3;
          case cV:
          case pV:
            return 4;
          default:
            return 1
        }
      }(VV)
    }

    function mV(VV) {
      var GV;
      return null !== (GV = aV.get(VV)) && void 0 !== GV ? GV : 4
    }

    function DV(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        lV = 0;
      for (let fV = 0; fV < Math.max(1, GV); fV++) lV += Math.max(1, FV >> fV) * Math.max(1, kV >> fV) * iV;
      return lV * mV(VV)
    }

    function CV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (VV instanceof ArrayBuffer) return VV.byteLength;
      if (!ArrayBuffer.isView(VV)) return 0;
      const kV = "BYTES_PER_ELEMENT" in VV ? VV.BYTES_PER_ELEMENT : 1,
        iV = VV.byteLength / kV,
        lV = FV > 0 ? FV : iV - GV;
      return Math.max(0, lV) * kV
    }

    function UV(VV) {
      return "number" === typeof VV ? VV : 0
    }

    function JV(VV, GV, FV, kV, iV) {
      var lV, fV, KV;
      const yV = function(VV) {
          var GV, FV, kV, iV, lV, fV, KV, yV;
          if ("object" !== typeof VV || null === VV || ArrayBuffer.isView(VV)) return null;
          const IV = null !== (GV = null === (FV = VV.constructor) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : "image",
            dV = VV,
            XV = null !== (kV = null !== (iV = null !== (lV = dV.naturalWidth) && void 0 !== lV ? lV : dV.videoWidth) && void 0 !== iV ? iV : dV.displayWidth) && void 0 !== kV ? kV : dV.width,
            MV = null !== (fV = null !== (KV = null !== (yV = dV.naturalHeight) && void 0 !== yV ? yV : dV.videoHeight) && void 0 !== KV ? KV : dV.displayHeight) && void 0 !== fV ? fV : dV.height;
          return "number" !== typeof XV || "number" !== typeof MV ? null : {
            kind: IV,
            width: XV,
            height: MV
          }
        }(VV),
        IV = "number" === typeof kV ? kV : null !== (lV = null === yV || void 0 === yV ? void 0 : yV.width) && void 0 !== lV ? lV : 0,
        dV = "number" === typeof iV ? iV : null !== (fV = null === yV || void 0 === yV ? void 0 : yV.height) && void 0 !== fV ? fV : 0;
      return {
        bytes: IV * dV * BV(UV(GV), UV(FV)),
        alloc: 0,
        w: IV,
        h: dV,
        kind: null !== (KV = null === yV || void 0 === yV ? void 0 : yV.kind) && void 0 !== KV ? KV : "image"
      }
    }

    function EV(VV, GV, FV, kV, iV, lV) {
      const fV = UV(GV),
        KV = UV(FV),
        yV = fV * KV * Math.max(1, UV(kV)) * BV(UV(iV), UV(lV));
      return null === VV || void 0 === VV ? {
        bytes: 0,
        alloc: yV,
        w: fV,
        h: KV,
        kind: ""
      } : "number" === typeof VV ? {
        bytes: yV,
        alloc: 0,
        w: fV,
        h: KV,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(VV) ? {
        bytes: yV,
        alloc: 0,
        w: fV,
        h: KV,
        kind: ""
      } : JV(VV, iV, lV, fV, KV)
    }

    function uV(VV, GV, FV) {
      return {
        bytes: "number" === typeof VV ? VV : CV(VV),
        alloc: 0,
        w: UV(GV),
        h: UV(FV),
        kind: "compressed"
      }
    }

    function rV(VV, GV, FV, kV) {
      return {
        bytes: CV(VV, UV(FV), UV(kV)),
        alloc: GV,
        w: null,
        h: null,
        kind: ""
      }
    }
    class ZV {
      constructor(VV, GV) {
        this.cols = VV, this.max = GV, this.rows = [], this.dropped = 0
      }
      push(VV) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(VV), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function WV(VV, GV) {
      return VV.indexOf(GV)
    }

    function vV(VV) {
      return Math.round(10 * VV) / 10
    }
    const SV = 5e3,
      PV = ["at", "tag", "cX", "w", "h", "bytes", "callMs"],
      HV = ["at", "key", "pipe"],
      nV = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      xV = WV(nV, "read"),
      sV = WV(nV, "statusMs"),
      NV = WV(nV, "drawnBefore"),
      zV = WV(nV, "firstDrawAt");
    class bV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = VV, this.frame = {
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
        }, this.ups = new ZV(PV, SV), this.pipes = new ZV(HV, SV), this.links = new ZV(nV, SV), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(VV) {
        return null === this.main || VV === this.main
      }
      takeFrame() {
        const VV = this.frame;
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
        }, VV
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
      install(VV) {
        const GV = (GV, FV) => {
          hV(VV, GV, ((VV, GV, kV) => (this.counted(VV) && FV(VV, GV), (0, KV.h)(kV, VV, GV))))
        };
        hV(VV, "fenceSync", ((VV, GV, FV) => (this.main = VV, (0, KV.h)(FV, VV, GV))));
        for (const FV of ["createTexture", "createBuffer"]) hV(VV, FV, ((VV, GV, FV) => {
          var kV;
          const iV = (0, KV.h)(FV, VV, GV),
            lV = null === (kV = window.bloxdRenderDebug) || void 0 === kV ? void 0 : kV.stallLabel;
          return null !== iV && "object" === typeof iV && lV && (this.labels.set(iV, lV), this.labelled++), iV
        }));
        GV("activeTexture", ((VV, GV) => {
          let [FV] = GV;
          this.unit = FV - fV.j.TEXTURE0
        })), GV("bindTexture", ((VV, GV) => {
          let [FV, kV] = GV;
          this.frame.binds++, this.textures.set(65536 * this.unit + FV, kV)
        }));
        for (const FV of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) GV(FV, ((VV, GV) => {
          this.frame.binds++;
          const kV = "bindBuffer" === FV ? GV[1] : GV[2];
          GV[0] === fV.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = kV : this.elements.set(this.vao, kV) : this.buffers.set(GV[0], kV)
        }));
        GV("bindVertexArray", ((VV, GV) => {
          let [FV] = GV;
          this.frame.binds++, this.vao = null !== FV && void 0 !== FV ? FV : null
        })), GV("bindSampler", (() => {
          this.frame.binds++
        })), GV("useProgram", ((VV, GV) => {
          let [FV] = GV;
          this.frame.binds++, this.program = null !== FV && void 0 !== FV ? FV : null
        })), GV("bindFramebuffer", ((VV, GV) => {
          let [FV, kV] = GV;
          if (this.frame.binds++, FV !== fV.j.FRAMEBUFFER && FV !== fV.j.DRAW_FRAMEBUFFER) return;
          const iV = null !== kV && void 0 !== kV ? kV : null;
          var lV;
          iV !== this.drawTarget && (null === (lV = this.onTargetSwitch) || void 0 === lV || lV.call(this, VV));
          this.drawTarget = iV
        }));
        for (const FV of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) GV(FV, (() => {
          this.draw()
        }));
        for (const FV of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) GV(FV, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        GV("flush", (() => {
          this.frame.flushes++
        }));
        for (const FV of ["readPixels", "getBufferSubData"]) GV(FV, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(GV), this.installUploads(VV), this.installLinks(VV, GV), hV(VV, "getExtension", ((VV, GV, FV) => {
          const kV = (0, KV.h)(FV, VV, GV);
          return "WEBGL_multi_draw" === GV[0] && null !== kV && "object" === typeof kV && this.wrapMultiDraw(VV, kV), kV
        }))
      }
      draw() {
        var VV, GV;
        this.frame.draws++, this.pass.draws++;
        const FV = this.program;
        if (null === FV || this.drawn.has(FV)) return;
        this.drawn.add(FV), this.frame.newPipes++, this.pass.newPipes++;
        const kV = vV(this.now()),
          iV = this.programs.get(FV);
        null !== iV && void 0 !== iV && iV.link && null === iV.link[zV] && (iV.link[zV] = kV), this.pipes.push([kV, null !== (VV = null === iV || void 0 === iV ? void 0 : iV.name) && void 0 !== VV ? VV : "?", null !== (GV = null === iV || void 0 === iV ? void 0 : iV.id) && void 0 !== GV ? GV : 0])
      }
      wrapMultiDraw(VV, GV) {
        var FV = this;
        const kV = GV;
        if (!kV.bloxdStall) {
          kV.bloxdStall = !0;
          for (const iV of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const lV = kV[iV];
            "function" === typeof lV && (kV[iV] = function() {
              FV.counted(VV) && FV.draw();
              for (var kV = arguments.length, iV = new Array(kV), fV = 0; fV < kV; fV++) iV[fV] = arguments[fV];
              return (0, KV.h)(lV, GV, iV)
            })
          }
        }
      }
      installAllocations(VV) {
        VV("texStorage2D", ((VV, GV) => {
          const [, FV, kV, iV, lV] = GV;
          this.frame.allocBytes += DV(kV, FV, iV, lV)
        })), VV("texStorage3D", ((VV, GV) => {
          const [, FV, kV, iV, lV, fV] = GV;
          this.frame.allocBytes += DV(kV, FV, iV, lV, fV)
        })), VV("renderbufferStorage", ((VV, GV) => {
          const [, FV, kV, iV] = GV;
          this.frame.allocBytes += kV * iV * mV(FV)
        })), VV("renderbufferStorageMultisample", ((VV, GV) => {
          const [, FV, kV, iV, lV] = GV;
          this.frame.allocBytes += Math.max(1, FV) * iV * lV * mV(kV)
        }))
      }
      installUploads(VV) {
        const GV = (GV, FV) => {
          hV(VV, GV, ((VV, kV, iV) => {
            if (!this.counted(VV)) return (0, KV.h)(iV, VV, kV);
            const lV = this.now(),
              fV = (0, KV.h)(iV, VV, kV);
            return this.uploaded(GV, kV, FV(kV), lV, this.now() - lV), fV
          }))
        };
        GV("texImage2D", (VV => 6 === VV.length ? JV(VV[5], VV[3], VV[4]) : EV(VV[8], VV[3], VV[4], 1, VV[6], VV[7]))), GV("texSubImage2D", (VV => 7 === VV.length ? JV(VV[6], VV[4], VV[5]) : EV(VV[8], VV[4], VV[5], 1, VV[6], VV[7]))), GV("texImage3D", (VV => EV(VV[9], VV[3], VV[4], VV[5], VV[7], VV[8]))), GV("texSubImage3D", (VV => EV(VV[10], VV[5], VV[6], VV[7], VV[8], VV[9]))), GV("compressedTexImage2D", (VV => uV(VV[6], VV[3], VV[4]))), GV("compressedTexSubImage2D", (VV => uV(VV[7], VV[4], VV[5]))), GV("bufferData", (VV => "number" === typeof VV[1] ? rV(0, VV[1]) : rV(VV[1], 0, VV[3], VV[4]))), GV("bufferSubData", (VV => rV(VV[2], 0, VV[3], VV[4])))
      }
      uploaded(VV, GV, FV, kV, iV) {
        if (this.frame.allocBytes += FV.alloc, 0 !== FV.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += FV.bytes, this.pass.upBytes += FV.bytes, FV.bytes >= 65536 || iV >= 10) {
            const lV = this.tagOf(VV, GV[0]);
            this.ups.push([vV(kV), lV, FV.kind ? `${VV}:${FV.kind}` : VV, FV.w, FV.h, FV.bytes, vV(iV)])
          }
          var lV;
          if (FV.bytes >= 1048576) null === (lV = this.onBigUpload) || void 0 === lV || lV.call(this)
        }
      }
      tagOf(VV, GV) {
        let FV;
        if (VV.startsWith("buffer")) FV = GV !== fV.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(GV) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const VV = GV > fV.j.TEXTURE_CUBE_MAP && GV <= fV.j.TEXTURE_CUBE_MAP + 7 ? fV.j.TEXTURE_CUBE_MAP : GV;
          FV = this.textures.get(65536 * this.unit + VV)
        }
        return FV && this.labels.get(FV) || "?"
      }
      installLinks(VV, GV) {
        GV("shaderSource", ((VV, GV) => {
          let [FV, kV] = GV;
          "string" === typeof kV && this.sources.set(FV, kV)
        })), GV("attachShader", ((VV, GV) => {
          var FV;
          let [kV, iV] = GV;
          const lV = null !== (FV = this.attached.get(kV)) && void 0 !== FV ? FV : [];
          lV.push(iV), this.attached.set(kV, lV)
        })), GV("linkProgram", ((VV, GV) => {
          var FV;
          let [kV] = GV;
          const iV = null !== (FV = this.programs.get(kV)) && void 0 !== FV ? FV : {
            id: this.nextProgram++,
            name: this.nameOf(kV),
            link: null
          };
          this.programs.set(kV, iV), iV.link && null === iV.link[xV] && this.linksPending--, iV.link = [iV.id, iV.name, vV(this.now()), null, null, 0, null], this.linksPending++, this.links.push(iV.link)
        })), hV(VV, "getProgramParameter", ((VV, GV, FV) => {
          var kV;
          const iV = GV[1] === fV.j.LINK_STATUS && this.counted(VV) ? this.programs.get(GV[0]) : void 0;
          if (null !== (null === iV || void 0 === iV || null === (kV = iV.link) || void 0 === kV ? void 0 : kV[xV])) return (0, KV.h)(FV, VV, GV);
          const lV = this.now(),
            yV = (0, KV.h)(FV, VV, GV),
            IV = this.now(),
            dV = iV.link;
          return dV[xV] = vV(IV), dV[sV] = vV(IV - lV), dV[NV] = null === dV[zV] ? 0 : 1, this.linksPending--, yV
        }))
      }
      nameOf(VV) {
        for (const iV of null !== (GV = this.attached.get(VV)) && void 0 !== GV ? GV : []) {
          var GV, FV, kV;
          const VV = null === (FV = fV.C.exec(null !== (kV = this.sources.get(iV)) && void 0 !== kV ? kV : "")) || void 0 === FV ? void 0 : FV[1];
          if (VV) return VV
        }
        return "?"
      }
    }

    function hV(VV, GV, FV) {
      (0, KV.k)(VV, GV, (VV => function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        return FV(this, kV, VV)
      }))
    }
    const QV = 37143;
    class VG {
      constructor(VV) {
        this.fenceSync = VV, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(VV, GV, FV) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const kV = this.fenceSync(VV);
        return null === kV ? (this.skipped++, !1) : (this.pending.push({
          gl: VV,
          sync: kV,
          row: GV,
          doneCol: FV
        }), !0)
      }
      poll(VV, GV) {
        if (0 === this.pending.length) return;
        this.polls++;
        const FV = null === GV || VV - GV > 8;
        let kV = 0;
        for (const iV of this.pending) {
          if (iV.gl.isContextLost()) {
            kV++;
            continue
          }
          const GV = iV.gl.getSyncParameter(iV.sync, 37140);
          if (37144 === GV) break;
          37145 === GV ? (iV.row[iV.doneCol] = vV(VV), iV.row[iV.doneCol + 1] = FV ? 1 : 0, FV && this.lateDone++, iV.gl.deleteSync(iV.sync), kV++) : (iV.row[iV.doneCol + 1] = -1, kV++)
        }
        this.pending.splice(0, kV)
      }
      dropAll() {
        for (const VV of this.pending) VV.gl.isContextLost() || VV.gl.deleteSync(VV.sync);
        this.pending.length = 0
      }
    }

    function GG(VV) {
      return GV => {
        Reflect.apply(VV, GV, [])
      }
    }
    const FG = ["due", "ran", "n"];
    class kG {
      constructor(VV, GV) {
        this.clock = VV, this.Jw = GV, this.rows = new ZV(FG, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.PX = () => {
          const VV = this.clock.now();
          this.keep(this.due, VV);
          const GV = this.lastRan;
          this.lastRan = VV, this.Jw(VV, GV), VV >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(VV) {
        this.stopAtMs = VV, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(VV) {
        this.stopAtMs = VV
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.PX, 4)
      }
      keep(VV, GV) {
        const FV = GV - VV <= 2;
        if (FV && null !== this.run) return this.run[1] = vV(GV), void this.run[2]++;
        const kV = [vV(VV), vV(GV), 1];
        this.run = this.rows.push(kV) && FV ? kV : null
      }
    }
    var iG = FV(1771);
    const lG = 40,
      fG = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      KG = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class yG extends ZV {
      constructor() {
        super(fG, 6e3), this.scriptCols = KG, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function IG(VV) {
      const GV = String(null !== VV && void 0 !== VV ? VV : ""),
        FV = GV.search(/[?#]/);
      return (FV < 0 ? GV : GV.slice(0, FV)).slice(0, 300)
    }

    function dG(VV) {
      const GV = String(null !== VV && void 0 !== VV ? VV : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(GV) ? IG(GV) : GV).slice(0, 200)
    }

    function XG(VV) {
      return "number" === typeof VV ? vV(VV) : null
    }

    function MG() {
      const VV = new yG;
      return VV.supported = null !== (0, iG.d)("long-animation-frame", (GV => {
        VV.push(function(VV) {
          const GV = Array.from(VV.scripts);
          return [XG(VV.startTime), XG(VV.duration), XG(VV.blockingDuration), XG(VV.renderStart), XG(VV.styleAndLayoutStart), Math.max(0, GV.length - lG), GV.slice(0, lG).map((VV => {
            var GV, FV, kV, iV;
            return [String(null !== (GV = VV.name) && void 0 !== GV ? GV : "").slice(0, 80), dG(VV.invoker), String(null !== (FV = VV.invokerType) && void 0 !== FV ? FV : ""), IG(VV.sourceURL), String(null !== (kV = VV.sourceFunctionName) && void 0 !== kV ? kV : "").slice(0, 120), null !== (iV = VV.sourceCharPosition) && void 0 !== iV ? iV : null, XG(VV.startTime), XG(VV.executionStart), XG(VV.duration), XG(VV.forcedStyleAndLayoutDuration), XG(VV.pauseDuration)]
          }))]
        }(GV))
      })), VV
    }
    const LG = 12e4,
      jG = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      RG = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      eG = WV(jG, "sub"),
      gG = WV(jG, "done"),
      YG = WV(RG, "f"),
      wG = WV(RG, "done");
    class oG {
      constructor(VV, GV, FV, kV, iV) {
        this.gl = VV, this.clock = FV, this.options = iV, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.PX = (VV, GV) => {
          this.fences.poll(VV, GV), null !== this.until && VV >= this.until && this.endCapture()
        }, this.targetSwitch = VV => {
          if (null === this.until || VV !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const GV = this.gl.pass;
          if (GV.draws + GV.clears + GV.upBytes === 0 || VV.isContextLost()) return;
          const FV = [null, this.segsThisFrame.length, vV(this.clock.now()), null, null, GV.draws, GV.newPipes, GV.upBytes];
          this.fences.put(VV, FV, wG) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(FV), this.record.segs.push(FV))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new VG(GV), this.heartbeat = new kG(FV, this.PX), VV.onTargetSwitch = this.targetSwitch, VV.onBigUpload = this.bigUpload;
        const lV = this.fences;
        this.record = {
          version: 1,
          segFences: iV.segFences,
          get labelled() {
            return VV.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new ZV(jG, 12e3),
          segs: new ZV(RG, 4e4),
          ups: VV.ups,
          pipes: VV.pipes,
          links: VV.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return lV.polls
            },
            get lateN() {
              return lV.lateDone
            },
            get skipped() {
              return lV.skipped
            }
          },
          loaf: kV
        }
      }
      joined() {
        const VV = this.clock.now();
        this.record.joined.push(vV(VV)), this.setUntil(VV + LG), this.heartbeat.start(VV + LG)
      }
      view() {
        const VV = this.clock.now();
        this.record.view = vV(VV), this.framesSinceView = 0, null !== this.until && (this.setUntil(VV + 25e3), this.heartbeat.stopAt(VV + 25e3))
      }
      frame(VV, GV) {
        const FV = this.gl.takeFrame(),
          iV = this.gl.main,
          lV = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const fV = VV.headerWord(kV.S.FrameIndex);
        for (const kV of lV) kV[YG] = fV;
        if (null === this.until) return void this.gl.resetPass();
        const KV = VV.headerWord(kV.S.Pacing) & kV.ib.AheadMask,
          yV = [fV, vV(GV), null, null, null, FV.draws, FV.binds, FV.newPipes, FV.upCalls];
        yV.push(FV.upBytes, FV.allocBytes, FV.readbacks, this.gl.linksPending, KV);
        if ((FV.draws + FV.clears + FV.upCalls + FV.binds > 0 || this.uploadOwed) && null !== iV && !iV.isContextLost()) {
          const VV = vV(this.clock.now());
          this.fences.put(iV, yV, gG) && (yV[eG] = VV, this.lastFenced = yV, FV.flushes > 0 && this.options.flush(iV))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(yV)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(VV) {
        this.until = VV, this.record.until = vV(VV)
      }
      watched() {
        if (null === this.watchedNow) {
          const VV = null !== this.framesSinceView && this.framesSinceView < 300,
            GV = this.lastFenced,
            FV = null === GV || void 0 === GV ? void 0 : GV[eG],
            kV = null !== GV && null === GV[gG] && "number" === typeof FV && this.clock.now() - FV >= 100;
          this.watchedNow = VV || kV
        }
        return this.watchedNow
      }
    }
    let OG = null;

    function tG() {
      if (null !== OG) return OG;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, lV.g)().stallLabels = "1";
      const VV = WebGL2RenderingContext.prototype,
        GV = (FV = VV.fenceSync, VV => Reflect.apply(FV, VV, [QV, 0]));
      var FV;
      const kV = {
          flush: GG(VV.flush),
          segFences: "0" !== (0, iV.n)("stallSegs")
        },
        fV = new bV;
      fV.install(VV);
      const KV = {
        now: () => performance.now(),
        setTimeout: (VV, GV) => window.setTimeout(VV, GV),
        clearTimeout: VV => {
          window.clearTimeout(VV)
        }
      };
      return OG = new oG(fV, GV, KV, MG(), kV), window.bloxdStall = OG.record, OG
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);