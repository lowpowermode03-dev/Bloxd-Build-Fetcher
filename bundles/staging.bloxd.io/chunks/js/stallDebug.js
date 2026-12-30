export const id = 77;
export const ids = [77];
export const modules = {
  8323: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => sK,
      G: () => RK,
      J: () => XK,
      L: () => jK,
      M: () => YK,
      P: () => qK,
      Q: () => LK,
      U: () => PK,
      V: () => AK,
      W: () => cK,
      Z: () => uK,
      b: () => rK,
      d: () => QK,
      e: () => WK,
      f: () => pK,
      j: () => tK,
      n: () => VK,
      r: () => UK,
      v: () => vK,
      z: () => aK
    });
    const pK = {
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
      aK = "_vs2fs_location0";

    function AK(KK) {
      return KK.replace(`\nvec3 ${aK} = vec3(0);\n`, `\nout vec3 ${aK};\n`)
    }
    const XK = 0,
      VK = 4,
      rK = 6,
      QK = [0, 1, 2, 0, 2, 3],
      WK = 2048,
      UK = 4,
      vK = 256,
      sK = 64,
      jK = 268435456,
      tK = 65536,
      RK = /^#version [^\n]*\/\/ program (\S+)$/m;

    function cK(KK) {
      return null === KK.name ? `#${KK.id}` : `#${KK.id} ${KK.name}`
    }
    const PK = [],
      uK = new WeakMap,
      YK = new WeakMap,
      qK = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let gK = 1;
    const IK = new WeakMap;

    function LK(KK) {
      if (null === KK) return 0;
      let wK = IK.get(KK);
      return void 0 === wK && (wK = gK++, IK.set(KK, wK)), wK
    }
  },
  8330: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => AK,
      h: () => XK,
      j: () => VK
    });
    var pK = iK(8333);
    const aK = 20,
      AK = 24,
      XK = Reflect.apply;

    function VK(KK, wK, iK) {
      if (!KK) return;
      const aK = KK[wK];
      if ("function" === typeof aK) {
        const AK = iK(aK);
        KK[wK] = AK, (0, pK.k)(AK, aK)
      }
    }
  },
  56097: (KK, wK, iK) => {
    iK.d(wK, {
      startStallDebug: () => Iw
    });
    var pK = iK(8645),
      aK = iK(2373),
      AK = iK(7649),
      XK = iK(8323),
      VK = iK(8330);
    const rK = 5121,
      QK = 5120,
      WK = 5125,
      UK = 5124,
      vK = 5126,
      sK = 32819,
      jK = 32820,
      tK = 33635,
      RK = 33640,
      cK = 35899,
      PK = 35902,
      uK = 34042,
      YK = 36269,
      qK = 33319,
      gK = 33320,
      IK = 6410,
      LK = 6407,
      HK = 36248,
      hK = 6408,
      NK = 36249,
      bK = new Map([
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

    function CK(KK, wK) {
      switch (wK) {
        case sK:
        case jK:
        case tK:
          return 2;
        case RK:
        case cK:
        case PK:
        case uK:
          return 4;
        case YK:
          return 8
      }
      return (wK === rK || wK === QK ? 1 : wK === vK || wK === WK || wK === UK ? 4 : 2) * function(KK) {
        switch (KK) {
          case qK:
          case gK:
          case IK:
            return 2;
          case LK:
          case HK:
            return 3;
          case hK:
          case NK:
            return 4;
          default:
            return 1
        }
      }(KK)
    }

    function DK(KK) {
      var wK;
      return null !== (wK = bK.get(KK)) && void 0 !== wK ? wK : 4
    }

    function JK(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        AK = 0;
      for (let XK = 0; XK < Math.max(1, wK); XK++) AK += Math.max(1, iK >> XK) * Math.max(1, pK >> XK) * aK;
      return AK * DK(KK)
    }

    function MK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (KK instanceof ArrayBuffer) return KK.byteLength;
      if (!ArrayBuffer.isView(KK)) return 0;
      const pK = "BYTES_PER_ELEMENT" in KK ? KK.BYTES_PER_ELEMENT : 1,
        aK = KK.byteLength / pK,
        AK = iK > 0 ? iK : aK - wK;
      return Math.max(0, AK) * pK
    }

    function OK(KK) {
      return "number" === typeof KK ? KK : 0
    }

    function dK(KK, wK, iK, pK, aK) {
      var AK, XK, VK;
      const rK = function(KK) {
          var wK, iK, pK, aK, AK, XK, VK, rK;
          if ("object" !== typeof KK || null === KK || ArrayBuffer.isView(KK)) return null;
          const QK = null !== (wK = null === (iK = KK.constructor) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "image",
            WK = KK,
            UK = null !== (pK = null !== (aK = null !== (AK = WK.naturalWidth) && void 0 !== AK ? AK : WK.videoWidth) && void 0 !== aK ? aK : WK.displayWidth) && void 0 !== pK ? pK : WK.width,
            vK = null !== (XK = null !== (VK = null !== (rK = WK.naturalHeight) && void 0 !== rK ? rK : WK.videoHeight) && void 0 !== VK ? VK : WK.displayHeight) && void 0 !== XK ? XK : WK.height;
          return "number" !== typeof UK || "number" !== typeof vK ? null : {
            kind: QK,
            width: UK,
            height: vK
          }
        }(KK),
        QK = "number" === typeof pK ? pK : null !== (AK = null === rK || void 0 === rK ? void 0 : rK.width) && void 0 !== AK ? AK : 0,
        WK = "number" === typeof aK ? aK : null !== (XK = null === rK || void 0 === rK ? void 0 : rK.height) && void 0 !== XK ? XK : 0;
      return {
        bytes: QK * WK * CK(OK(wK), OK(iK)),
        alloc: 0,
        w: QK,
        h: WK,
        kind: null !== (VK = null === rK || void 0 === rK ? void 0 : rK.kind) && void 0 !== VK ? VK : "image"
      }
    }

    function fK(KK, wK, iK, pK, aK, AK) {
      const XK = OK(wK),
        VK = OK(iK),
        rK = XK * VK * Math.max(1, OK(pK)) * CK(OK(aK), OK(AK));
      return null === KK || void 0 === KK ? {
        bytes: 0,
        alloc: rK,
        w: XK,
        h: VK,
        kind: ""
      } : "number" === typeof KK ? {
        bytes: rK,
        alloc: 0,
        w: XK,
        h: VK,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(KK) ? {
        bytes: rK,
        alloc: 0,
        w: XK,
        h: VK,
        kind: ""
      } : dK(KK, aK, AK, XK, VK)
    }

    function eK(KK, wK, iK) {
      return {
        bytes: "number" === typeof KK ? KK : MK(KK),
        alloc: 0,
        w: OK(wK),
        h: OK(iK),
        kind: "compressed"
      }
    }

    function oK(KK, wK, iK, pK) {
      return {
        bytes: MK(KK, OK(iK), OK(pK)),
        alloc: wK,
        w: null,
        h: null,
        kind: ""
      }
    }
    class FK {
      constructor(KK, wK) {
        this.cols = KK, this.max = wK, this.rows = [], this.dropped = 0
      }
      push(KK) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(KK), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function ZK(KK, wK) {
      return KK.indexOf(wK)
    }

    function xK(KK) {
      return Math.round(10 * KK) / 10
    }
    const yK = 5e3,
      zK = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      SK = ["at", "key", "pipe"],
      mK = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      TK = ZK(mK, "read"),
      GK = ZK(mK, "statusMs"),
      EK = ZK(mK, "drawnBefore"),
      kK = ZK(mK, "firstDrawAt");
    class lK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = KK, this.frame = {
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
        }, this.ups = new FK(zK, yK), this.pipes = new FK(SK, yK), this.links = new FK(mK, yK), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(KK) {
        return null === this.main || KK === this.main
      }
      takeFrame() {
        const KK = this.frame;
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
        }, KK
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
      install(KK) {
        const wK = (wK, iK) => {
          nK(KK, wK, ((KK, wK, pK) => (this.counted(KK) && iK(KK, wK), (0, VK.h)(pK, KK, wK))))
        };
        nK(KK, "fenceSync", ((KK, wK, iK) => (this.main = KK, (0, VK.h)(iK, KK, wK))));
        for (const iK of ["createTexture", "createBuffer"]) nK(KK, iK, ((KK, wK, iK) => {
          var pK;
          const aK = (0, VK.h)(iK, KK, wK),
            AK = null === (pK = window.bloxdRenderDebug) || void 0 === pK ? void 0 : pK.stallLabel;
          return null !== aK && "object" === typeof aK && AK && (this.labels.set(aK, AK), this.labelled++), aK
        }));
        wK("activeTexture", ((KK, wK) => {
          let [iK] = wK;
          this.unit = iK - XK.f.TEXTURE0
        })), wK("bindTexture", ((KK, wK) => {
          let [iK, pK] = wK;
          this.frame.binds++, this.textures.set(65536 * this.unit + iK, pK)
        }));
        for (const iK of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) wK(iK, ((KK, wK) => {
          this.frame.binds++;
          const pK = "bindBuffer" === iK ? wK[1] : wK[2];
          wK[0] === XK.f.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = pK : this.elements.set(this.vao, pK) : this.buffers.set(wK[0], pK)
        }));
        wK("bindVertexArray", ((KK, wK) => {
          let [iK] = wK;
          this.frame.binds++, this.vao = null !== iK && void 0 !== iK ? iK : null
        })), wK("bindSampler", (() => {
          this.frame.binds++
        })), wK("useProgram", ((KK, wK) => {
          let [iK] = wK;
          this.frame.binds++, this.program = null !== iK && void 0 !== iK ? iK : null
        })), wK("bindFramebuffer", ((KK, wK) => {
          let [iK, pK] = wK;
          if (this.frame.binds++, iK !== XK.f.FRAMEBUFFER && iK !== XK.f.DRAW_FRAMEBUFFER) return;
          const aK = null !== pK && void 0 !== pK ? pK : null;
          var AK;
          aK !== this.drawTarget && (null === (AK = this.onTargetSwitch) || void 0 === AK || AK.call(this, KK));
          this.drawTarget = aK
        }));
        for (const iK of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) wK(iK, (() => {
          this.draw()
        }));
        for (const iK of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) wK(iK, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        wK("flush", (() => {
          this.frame.flushes++
        }));
        for (const iK of ["readPixels", "getBufferSubData"]) wK(iK, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(wK), this.installUploads(KK), this.installLinks(KK, wK), nK(KK, "getExtension", ((KK, wK, iK) => {
          const pK = (0, VK.h)(iK, KK, wK);
          return "WEBGL_multi_draw" === wK[0] && null !== pK && "object" === typeof pK && this.wrapMultiDraw(KK, pK), pK
        }))
      }
      draw() {
        var KK, wK;
        this.frame.draws++, this.pass.draws++;
        const iK = this.program;
        if (null === iK || this.drawn.has(iK)) return;
        this.drawn.add(iK), this.frame.newPipes++, this.pass.newPipes++;
        const pK = xK(this.now()),
          aK = this.programs.get(iK);
        null !== aK && void 0 !== aK && aK.link && null === aK.link[kK] && (aK.link[kK] = pK), this.pipes.push([pK, null !== (KK = null === aK || void 0 === aK ? void 0 : aK.name) && void 0 !== KK ? KK : "?", null !== (wK = null === aK || void 0 === aK ? void 0 : aK.id) && void 0 !== wK ? wK : 0])
      }
      wrapMultiDraw(KK, wK) {
        var iK = this;
        const pK = wK;
        if (!pK.bloxdStall) {
          pK.bloxdStall = !0;
          for (const aK of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const AK = pK[aK];
            "function" === typeof AK && (pK[aK] = function() {
              iK.counted(KK) && iK.draw();
              for (var pK = arguments.length, aK = new Array(pK), XK = 0; XK < pK; XK++) aK[XK] = arguments[XK];
              return (0, VK.h)(AK, wK, aK)
            })
          }
        }
      }
      installAllocations(KK) {
        KK("texStorage2D", ((KK, wK) => {
          const [, iK, pK, aK, AK] = wK;
          this.frame.allocBytes += JK(pK, iK, aK, AK)
        })), KK("texStorage3D", ((KK, wK) => {
          const [, iK, pK, aK, AK, XK] = wK;
          this.frame.allocBytes += JK(pK, iK, aK, AK, XK)
        })), KK("renderbufferStorage", ((KK, wK) => {
          const [, iK, pK, aK] = wK;
          this.frame.allocBytes += pK * aK * DK(iK)
        })), KK("renderbufferStorageMultisample", ((KK, wK) => {
          const [, iK, pK, aK, AK] = wK;
          this.frame.allocBytes += Math.max(1, iK) * aK * AK * DK(pK)
        }))
      }
      installUploads(KK) {
        const wK = (wK, iK) => {
          nK(KK, wK, ((KK, pK, aK) => {
            if (!this.counted(KK)) return (0, VK.h)(aK, KK, pK);
            const AK = this.now(),
              XK = (0, VK.h)(aK, KK, pK);
            return this.uploaded(wK, pK, iK(pK), AK, this.now() - AK), XK
          }))
        };
        wK("texImage2D", (KK => 6 === KK.length ? dK(KK[5], KK[3], KK[4]) : fK(KK[8], KK[3], KK[4], 1, KK[6], KK[7]))), wK("texSubImage2D", (KK => 7 === KK.length ? dK(KK[6], KK[4], KK[5]) : fK(KK[8], KK[4], KK[5], 1, KK[6], KK[7]))), wK("texImage3D", (KK => fK(KK[9], KK[3], KK[4], KK[5], KK[7], KK[8]))), wK("texSubImage3D", (KK => fK(KK[10], KK[5], KK[6], KK[7], KK[8], KK[9]))), wK("compressedTexImage2D", (KK => eK(KK[6], KK[3], KK[4]))), wK("compressedTexSubImage2D", (KK => eK(KK[7], KK[4], KK[5]))), wK("bufferData", (KK => "number" === typeof KK[1] ? oK(0, KK[1]) : oK(KK[1], 0, KK[3], KK[4]))), wK("bufferSubData", (KK => oK(KK[2], 0, KK[3], KK[4])))
      }
      uploaded(KK, wK, iK, pK, aK) {
        if (this.frame.allocBytes += iK.alloc, 0 !== iK.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += iK.bytes, this.pass.upBytes += iK.bytes, iK.bytes >= 65536 || aK >= 10) {
            const AK = this.tagOf(KK, wK[0]);
            this.ups.push([xK(pK), AK, iK.kind ? `${KK}:${iK.kind}` : KK, iK.w, iK.h, iK.bytes, xK(aK)])
          }
          var AK;
          if (iK.bytes >= 1048576) null === (AK = this.onBigUpload) || void 0 === AK || AK.call(this)
        }
      }
      tagOf(KK, wK) {
        let iK;
        if (KK.startsWith("buffer")) iK = wK !== XK.f.ELEMENT_ARRAY_BUFFER ? this.buffers.get(wK) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const KK = wK > XK.f.TEXTURE_CUBE_MAP && wK <= XK.f.TEXTURE_CUBE_MAP + 7 ? XK.f.TEXTURE_CUBE_MAP : wK;
          iK = this.textures.get(65536 * this.unit + KK)
        }
        return iK && this.labels.get(iK) || "?"
      }
      installLinks(KK, wK) {
        wK("shaderSource", ((KK, wK) => {
          let [iK, pK] = wK;
          "string" === typeof pK && this.sources.set(iK, pK)
        })), wK("attachShader", ((KK, wK) => {
          var iK;
          let [pK, aK] = wK;
          const AK = null !== (iK = this.attached.get(pK)) && void 0 !== iK ? iK : [];
          AK.push(aK), this.attached.set(pK, AK)
        })), wK("linkProgram", ((KK, wK) => {
          var iK;
          let [pK] = wK;
          const aK = null !== (iK = this.programs.get(pK)) && void 0 !== iK ? iK : {
            id: this.nextProgram++,
            name: this.nameOf(pK),
            link: null
          };
          this.programs.set(pK, aK), aK.link && null === aK.link[TK] && this.linksPending--, aK.link = [aK.id, aK.name, xK(this.now()), null, null, 0, null], this.linksPending++, this.links.push(aK.link)
        })), nK(KK, "getProgramParameter", ((KK, wK, iK) => {
          var pK;
          const aK = wK[1] === XK.f.LINK_STATUS && this.counted(KK) ? this.programs.get(wK[0]) : void 0;
          if (null !== (null === aK || void 0 === aK || null === (pK = aK.link) || void 0 === pK ? void 0 : pK[TK])) return (0, VK.h)(iK, KK, wK);
          const AK = this.now(),
            rK = (0, VK.h)(iK, KK, wK),
            QK = this.now(),
            WK = aK.link;
          return WK[TK] = xK(QK), WK[GK] = xK(QK - AK), WK[EK] = null === WK[kK] ? 0 : 1, this.linksPending--, rK
        }))
      }
      nameOf(KK) {
        for (const aK of null !== (wK = this.attached.get(KK)) && void 0 !== wK ? wK : []) {
          var wK, iK, pK;
          const KK = null === (iK = XK.G.exec(null !== (pK = this.sources.get(aK)) && void 0 !== pK ? pK : "")) || void 0 === iK ? void 0 : iK[1];
          if (KK) return KK
        }
        return "?"
      }
    }

    function nK(KK, wK, iK) {
      (0, VK.j)(KK, wK, (KK => function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        return iK(this, pK, KK)
      }))
    }
    const BK = 37143;
    class Kw {
      constructor(KK) {
        this.fenceSync = KK, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(KK, wK, iK) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const pK = this.fenceSync(KK);
        return null === pK ? (this.skipped++, !1) : (this.pending.push({
          gl: KK,
          sync: pK,
          row: wK,
          doneCol: iK
        }), !0)
      }
      poll(KK, wK) {
        if (0 === this.pending.length) return;
        this.polls++;
        const iK = null === wK || KK - wK > 8;
        let pK = 0;
        for (const aK of this.pending) {
          if (aK.gl.isContextLost()) {
            pK++;
            continue
          }
          const wK = aK.gl.getSyncParameter(aK.sync, 37140);
          if (37144 === wK) break;
          37145 === wK ? (aK.row[aK.doneCol] = xK(KK), aK.row[aK.doneCol + 1] = iK ? 1 : 0, iK && this.lateDone++, aK.gl.deleteSync(aK.sync), pK++) : (aK.row[aK.doneCol + 1] = -1, pK++)
        }
        this.pending.splice(0, pK)
      }
      dropAll() {
        for (const KK of this.pending) KK.gl.isContextLost() || KK.gl.deleteSync(KK.sync);
        this.pending.length = 0
      }
    }

    function ww(KK) {
      return wK => {
        Reflect.apply(KK, wK, [])
      }
    }
    const iw = ["due", "ran", "n"];
    class pw {
      constructor(KK, wK) {
        this.clock = KK, this.vI = wK, this.rows = new FK(iw, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.wv = () => {
          const KK = this.clock.now();
          this.keep(this.due, KK);
          const wK = this.lastRan;
          this.lastRan = KK, this.vI(KK, wK), KK >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(KK) {
        this.stopAtMs = KK, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(KK) {
        this.stopAtMs = KK
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.wv, 4)
      }
      keep(KK, wK) {
        const iK = wK - KK <= 2;
        if (iK && null !== this.run) return this.run[1] = xK(wK), void this.run[2]++;
        const pK = [xK(KK), xK(wK), 1];
        this.run = this.rows.push(pK) && iK ? pK : null
      }
    }
    var aw = iK(1711);
    const Aw = 40,
      Xw = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Vw = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class rw extends FK {
      constructor() {
        super(Xw, 6e3), this.scriptCols = Vw, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Qw(KK) {
      const wK = String(null !== KK && void 0 !== KK ? KK : ""),
        iK = wK.search(/[?#]/);
      return (iK < 0 ? wK : wK.slice(0, iK)).slice(0, 300)
    }

    function Ww(KK) {
      const wK = String(null !== KK && void 0 !== KK ? KK : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(wK) ? Qw(wK) : wK).slice(0, 200)
    }

    function Uw(KK) {
      return "number" === typeof KK ? xK(KK) : null
    }

    function vw() {
      const KK = new rw;
      return KK.supported = null !== (0, aw.d)("long-animation-frame", (wK => {
        KK.push(function(KK) {
          const wK = Array.from(KK.scripts);
          return [Uw(KK.startTime), Uw(KK.duration), Uw(KK.blockingDuration), Uw(KK.renderStart), Uw(KK.styleAndLayoutStart), Math.max(0, wK.length - Aw), wK.slice(0, Aw).map((KK => {
            var wK, iK, pK, aK;
            return [String(null !== (wK = KK.name) && void 0 !== wK ? wK : "").slice(0, 80), Ww(KK.invoker), String(null !== (iK = KK.invokerType) && void 0 !== iK ? iK : ""), Qw(KK.sourceURL), String(null !== (pK = KK.sourceFunctionName) && void 0 !== pK ? pK : "").slice(0, 120), null !== (aK = KK.sourceCharPosition) && void 0 !== aK ? aK : null, Uw(KK.startTime), Uw(KK.executionStart), Uw(KK.duration), Uw(KK.forcedStyleAndLayoutDuration), Uw(KK.pauseDuration)]
          }))]
        }(wK))
      })), KK
    }
    const sw = 12e4,
      jw = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      tw = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Rw = ZK(jw, "sub"),
      Pw = ZK(jw, "done"),
      uw = ZK(tw, "f"),
      Yw = ZK(tw, "done");
    class qw {
      constructor(KK, wK, iK, pK, aK) {
        this.gl = KK, this.clock = iK, this.options = aK, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.wv = (KK, wK) => {
          this.fences.poll(KK, wK), null !== this.until && KK >= this.until && this.endCapture()
        }, this.targetSwitch = KK => {
          if (null === this.until || KK !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const wK = this.gl.pass;
          if (wK.draws + wK.clears + wK.upBytes === 0 || KK.isContextLost()) return;
          const iK = [null, this.segsThisFrame.length, xK(this.clock.now()), null, null, wK.draws, wK.newPipes, wK.upBytes];
          this.fences.put(KK, iK, Yw) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(iK), this.record.segs.push(iK))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Kw(wK), this.heartbeat = new pw(iK, this.wv), KK.onTargetSwitch = this.targetSwitch, KK.onBigUpload = this.bigUpload;
        const AK = this.fences;
        this.record = {
          version: 1,
          segFences: aK.segFences,
          get labelled() {
            return KK.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new FK(jw, 12e3),
          segs: new FK(tw, 4e4),
          ups: KK.ups,
          pipes: KK.pipes,
          links: KK.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return AK.polls
            },
            get lateN() {
              return AK.lateDone
            },
            get skipped() {
              return AK.skipped
            }
          },
          loaf: pK
        }
      }
      joined() {
        const KK = this.clock.now();
        this.record.joined.push(xK(KK)), this.setUntil(KK + sw), this.heartbeat.start(KK + sw)
      }
      view() {
        const KK = this.clock.now();
        this.record.view = xK(KK), this.framesSinceView = 0, null !== this.until && (this.setUntil(KK + 25e3), this.heartbeat.stopAt(KK + 25e3))
      }
      frame(KK, wK) {
        const iK = this.gl.takeFrame(),
          aK = this.gl.main,
          AK = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const XK = KK.headerWord(pK.mb.FrameIndex);
        for (const pK of AK) pK[uw] = XK;
        if (null === this.until) return void this.gl.resetPass();
        const VK = KK.headerWord(pK.mb.Pacing) & pK.Db.AheadMask,
          rK = [XK, xK(wK), null, null, null, iK.draws, iK.binds, iK.newPipes, iK.upCalls];
        rK.push(iK.upBytes, iK.allocBytes, iK.readbacks, this.gl.linksPending, VK);
        if ((iK.draws + iK.clears + iK.upCalls + iK.binds > 0 || this.uploadOwed) && null !== aK && !aK.isContextLost()) {
          const KK = xK(this.clock.now());
          this.fences.put(aK, rK, Pw) && (rK[Rw] = KK, this.lastFenced = rK, iK.flushes > 0 && this.options.flush(aK))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(rK)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(KK) {
        this.until = KK, this.record.until = xK(KK)
      }
      watched() {
        if (null === this.watchedNow) {
          const KK = null !== this.framesSinceView && this.framesSinceView < 300,
            wK = this.lastFenced,
            iK = null === wK || void 0 === wK ? void 0 : wK[Rw],
            pK = null !== wK && null === wK[Pw] && "number" === typeof iK && this.clock.now() - iK >= 100;
          this.watchedNow = KK || pK
        }
        return this.watchedNow
      }
    }
    let gw = null;

    function Iw() {
      if (null !== gw) return gw;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, AK.f)().stallLabels = "1";
      const KK = WebGL2RenderingContext.prototype,
        wK = (iK = KK.fenceSync, KK => Reflect.apply(iK, KK, [BK, 0]));
      var iK;
      const pK = {
          flush: ww(KK.flush),
          segFences: "0" !== (0, aK.m)("stallSegs")
        },
        XK = new lK;
      XK.install(KK);
      const VK = {
        now: () => performance.now(),
        setTimeout: (KK, wK) => window.setTimeout(KK, wK),
        clearTimeout: KK => {
          window.clearTimeout(KK)
        }
      };
      return gw = new qw(XK, wK, VK, vw(), pK), window.bloxdStall = gw.record, gw
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);