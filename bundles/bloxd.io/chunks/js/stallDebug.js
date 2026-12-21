export const id = 75;
export const ids = [75];
export const modules = {
  7617: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => AE,
      F: () => lE,
      J: () => ME,
      L: () => TE,
      P: () => yE,
      S: () => hE,
      U: () => oE,
      Y: () => pE,
      _: () => PE,
      ab: () => JE,
      b: () => DE,
      d: () => qE,
      g: () => CE,
      j: () => uE,
      n: () => eE,
      r: () => UE,
      t: () => IE,
      w: () => cE,
      y: () => OE,
      z: () => LE
    });
    const uE = {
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
      OE = "_vs2fs_location0";

    function pE(EE) {
      return EE.replace(`\nvec3 ${OE} = vec3(0);\n`, `\nout vec3 ${OE};\n`)
    }
    const lE = 0,
      UE = 4,
      DE = 6,
      qE = [0, 1, 2, 0, 2, 3],
      CE = 2048,
      IE = 4,
      cE = 256,
      LE = 64,
      ME = 268435456,
      eE = 65536,
      AE = /^#version [^\n]*\/\/ program (\S+)$/m;

    function PE(EE) {
      return null === EE.name ? `#${EE.id}` : `#${EE.id} ${EE.name}`
    }
    const oE = [],
      JE = new WeakMap,
      TE = new WeakMap,
      yE = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let bE = 1;
    const HE = new WeakMap;

    function hE(EE) {
      if (null === EE) return 0;
      let mE = HE.get(EE);
      return void 0 === mE && (mE = bE++, HE.set(EE, mE)), mE
    }
  },
  7623: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      g: () => pE,
      i: () => lE,
      k: () => UE
    });
    var uE = XE(7630);
    const OE = 20,
      pE = 24,
      lE = Reflect.apply;

    function UE(EE, mE, XE) {
      if (!EE) return;
      const OE = EE[mE];
      if ("function" === typeof OE) {
        const pE = XE(OE);
        EE[mE] = pE, (0, uE.j)(pE, OE)
      }
    }
  },
  54780: (EE, mE, XE) => {
    XE.d(mE, {
      startStallDebug: () => bm
    });
    var uE = XE(7849),
      OE = XE(1726),
      pE = XE(6978),
      lE = XE(7617),
      UE = XE(7623);
    const DE = 5121,
      qE = 5120,
      CE = 5125,
      IE = 5124,
      cE = 5126,
      LE = 32819,
      ME = 32820,
      eE = 33635,
      AE = 33640,
      PE = 35899,
      oE = 35902,
      JE = 34042,
      TE = 36269,
      yE = 33319,
      bE = 33320,
      HE = 6410,
      hE = 6407,
      jE = 36248,
      zE = 6408,
      QE = 36249,
      SE = new Map([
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

    function iE(EE, mE) {
      switch (mE) {
        case LE:
        case ME:
        case eE:
          return 2;
        case AE:
        case PE:
        case oE:
        case JE:
          return 4;
        case TE:
          return 8
      }
      return (mE === DE || mE === qE ? 1 : mE === cE || mE === CE || mE === IE ? 4 : 2) * function(EE) {
        switch (EE) {
          case yE:
          case bE:
          case HE:
            return 2;
          case hE:
          case jE:
            return 3;
          case zE:
          case QE:
            return 4;
          default:
            return 1
        }
      }(EE)
    }

    function sE(EE) {
      var mE;
      return null !== (mE = SE.get(EE)) && void 0 !== mE ? mE : 4
    }

    function RE(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        pE = 0;
      for (let lE = 0; lE < Math.max(1, mE); lE++) pE += Math.max(1, XE >> lE) * Math.max(1, uE >> lE) * OE;
      return pE * sE(EE)
    }

    function BE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (EE instanceof ArrayBuffer) return EE.byteLength;
      if (!ArrayBuffer.isView(EE)) return 0;
      const uE = "BYTES_PER_ELEMENT" in EE ? EE.BYTES_PER_ELEMENT : 1,
        OE = EE.byteLength / uE,
        pE = XE > 0 ? XE : OE - mE;
      return Math.max(0, pE) * uE
    }

    function fE(EE) {
      return "number" === typeof EE ? EE : 0
    }

    function KE(EE, mE, XE, uE, OE) {
      var pE, lE, UE;
      const DE = function(EE) {
          var mE, XE, uE, OE, pE, lE, UE, DE;
          if ("object" !== typeof EE || null === EE || ArrayBuffer.isView(EE)) return null;
          const qE = null !== (mE = null === (XE = EE.constructor) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "image",
            CE = EE,
            IE = null !== (uE = null !== (OE = null !== (pE = CE.naturalWidth) && void 0 !== pE ? pE : CE.videoWidth) && void 0 !== OE ? OE : CE.displayWidth) && void 0 !== uE ? uE : CE.width,
            cE = null !== (lE = null !== (UE = null !== (DE = CE.naturalHeight) && void 0 !== DE ? DE : CE.videoHeight) && void 0 !== UE ? UE : CE.displayHeight) && void 0 !== lE ? lE : CE.height;
          return "number" !== typeof IE || "number" !== typeof cE ? null : {
            kind: qE,
            width: IE,
            height: cE
          }
        }(EE),
        qE = "number" === typeof uE ? uE : null !== (pE = null === DE || void 0 === DE ? void 0 : DE.width) && void 0 !== pE ? pE : 0,
        CE = "number" === typeof OE ? OE : null !== (lE = null === DE || void 0 === DE ? void 0 : DE.height) && void 0 !== lE ? lE : 0;
      return {
        bytes: qE * CE * iE(fE(mE), fE(XE)),
        alloc: 0,
        w: qE,
        h: CE,
        kind: null !== (UE = null === DE || void 0 === DE ? void 0 : DE.kind) && void 0 !== UE ? UE : "image"
      }
    }

    function gE(EE, mE, XE, uE, OE, pE) {
      const lE = fE(mE),
        UE = fE(XE),
        DE = lE * UE * Math.max(1, fE(uE)) * iE(fE(OE), fE(pE));
      return null === EE || void 0 === EE ? {
        bytes: 0,
        alloc: DE,
        w: lE,
        h: UE,
        kind: ""
      } : "number" === typeof EE ? {
        bytes: DE,
        alloc: 0,
        w: lE,
        h: UE,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(EE) ? {
        bytes: DE,
        alloc: 0,
        w: lE,
        h: UE,
        kind: ""
      } : KE(EE, OE, pE, lE, UE)
    }

    function WE(EE, mE, XE) {
      return {
        bytes: "number" === typeof EE ? EE : BE(EE),
        alloc: 0,
        w: fE(mE),
        h: fE(XE),
        kind: "compressed"
      }
    }

    function xE(EE, mE, XE, uE) {
      return {
        bytes: BE(EE, fE(XE), fE(uE)),
        alloc: mE,
        w: null,
        h: null,
        kind: ""
      }
    }
    class NE {
      constructor(EE, mE) {
        this.cols = EE, this.max = mE, this.rows = [], this.dropped = 0
      }
      push(EE) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(EE), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function FE(EE, mE) {
      return EE.indexOf(mE)
    }

    function wE(EE) {
      return Math.round(10 * EE) / 10
    }
    const GE = 5e3,
      vE = ["at", "tag", "eI", "w", "h", "bytes", "callMs"],
      nE = ["at", "key", "pipe"],
      VE = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      YE = FE(VE, "read"),
      kE = FE(VE, "statusMs"),
      rE = FE(VE, "drawnBefore"),
      ZE = FE(VE, "firstDrawAt");
    class dE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = EE, this.frame = {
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
        }, this.ups = new NE(vE, GE), this.pipes = new NE(nE, GE), this.links = new NE(VE, GE), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(EE) {
        return null === this.main || EE === this.main
      }
      takeFrame() {
        const EE = this.frame;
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
        }, EE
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
      install(EE) {
        const mE = (mE, XE) => {
          aE(EE, mE, ((EE, mE, uE) => (this.counted(EE) && XE(EE, mE), (0, UE.i)(uE, EE, mE))))
        };
        aE(EE, "fenceSync", ((EE, mE, XE) => (this.main = EE, (0, UE.i)(XE, EE, mE))));
        for (const XE of ["createTexture", "createBuffer"]) aE(EE, XE, ((EE, mE, XE) => {
          var uE;
          const OE = (0, UE.i)(XE, EE, mE),
            pE = null === (uE = window.bloxdRenderDebug) || void 0 === uE ? void 0 : uE.stallLabel;
          return null !== OE && "object" === typeof OE && pE && (this.labels.set(OE, pE), this.labelled++), OE
        }));
        mE("activeTexture", ((EE, mE) => {
          let [XE] = mE;
          this.unit = XE - lE.j.TEXTURE0
        })), mE("bindTexture", ((EE, mE) => {
          let [XE, uE] = mE;
          this.frame.binds++, this.textures.set(65536 * this.unit + XE, uE)
        }));
        for (const XE of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) mE(XE, ((EE, mE) => {
          this.frame.binds++;
          const uE = "bindBuffer" === XE ? mE[1] : mE[2];
          mE[0] === lE.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = uE : this.elements.set(this.vao, uE) : this.buffers.set(mE[0], uE)
        }));
        mE("bindVertexArray", ((EE, mE) => {
          let [XE] = mE;
          this.frame.binds++, this.vao = null !== XE && void 0 !== XE ? XE : null
        })), mE("bindSampler", (() => {
          this.frame.binds++
        })), mE("useProgram", ((EE, mE) => {
          let [XE] = mE;
          this.frame.binds++, this.program = null !== XE && void 0 !== XE ? XE : null
        })), mE("bindFramebuffer", ((EE, mE) => {
          let [XE, uE] = mE;
          if (this.frame.binds++, XE !== lE.j.FRAMEBUFFER && XE !== lE.j.DRAW_FRAMEBUFFER) return;
          const OE = null !== uE && void 0 !== uE ? uE : null;
          var pE;
          OE !== this.drawTarget && (null === (pE = this.onTargetSwitch) || void 0 === pE || pE.call(this, EE));
          this.drawTarget = OE
        }));
        for (const XE of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) mE(XE, (() => {
          this.draw()
        }));
        for (const XE of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) mE(XE, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        mE("flush", (() => {
          this.frame.flushes++
        }));
        for (const XE of ["readPixels", "getBufferSubData"]) mE(XE, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(mE), this.installUploads(EE), this.installLinks(EE, mE), aE(EE, "getExtension", ((EE, mE, XE) => {
          const uE = (0, UE.i)(XE, EE, mE);
          return "WEBGL_multi_draw" === mE[0] && null !== uE && "object" === typeof uE && this.wrapMultiDraw(EE, uE), uE
        }))
      }
      draw() {
        var EE, mE;
        this.frame.draws++, this.pass.draws++;
        const XE = this.program;
        if (null === XE || this.drawn.has(XE)) return;
        this.drawn.add(XE), this.frame.newPipes++, this.pass.newPipes++;
        const uE = wE(this.now()),
          OE = this.programs.get(XE);
        null !== OE && void 0 !== OE && OE.link && null === OE.link[ZE] && (OE.link[ZE] = uE), this.pipes.push([uE, null !== (EE = null === OE || void 0 === OE ? void 0 : OE.name) && void 0 !== EE ? EE : "?", null !== (mE = null === OE || void 0 === OE ? void 0 : OE.id) && void 0 !== mE ? mE : 0])
      }
      wrapMultiDraw(EE, mE) {
        var XE = this;
        const uE = mE;
        if (!uE.bloxdStall) {
          uE.bloxdStall = !0;
          for (const OE of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const pE = uE[OE];
            "function" === typeof pE && (uE[OE] = function() {
              XE.counted(EE) && XE.draw();
              for (var uE = arguments.length, OE = new Array(uE), lE = 0; lE < uE; lE++) OE[lE] = arguments[lE];
              return (0, UE.i)(pE, mE, OE)
            })
          }
        }
      }
      installAllocations(EE) {
        EE("texStorage2D", ((EE, mE) => {
          const [, XE, uE, OE, pE] = mE;
          this.frame.allocBytes += RE(uE, XE, OE, pE)
        })), EE("texStorage3D", ((EE, mE) => {
          const [, XE, uE, OE, pE, lE] = mE;
          this.frame.allocBytes += RE(uE, XE, OE, pE, lE)
        })), EE("renderbufferStorage", ((EE, mE) => {
          const [, XE, uE, OE] = mE;
          this.frame.allocBytes += uE * OE * sE(XE)
        })), EE("renderbufferStorageMultisample", ((EE, mE) => {
          const [, XE, uE, OE, pE] = mE;
          this.frame.allocBytes += Math.max(1, XE) * OE * pE * sE(uE)
        }))
      }
      installUploads(EE) {
        const mE = (mE, XE) => {
          aE(EE, mE, ((EE, uE, OE) => {
            if (!this.counted(EE)) return (0, UE.i)(OE, EE, uE);
            const pE = this.now(),
              lE = (0, UE.i)(OE, EE, uE);
            return this.uploaded(mE, uE, XE(uE), pE, this.now() - pE), lE
          }))
        };
        mE("texImage2D", (EE => 6 === EE.length ? KE(EE[5], EE[3], EE[4]) : gE(EE[8], EE[3], EE[4], 1, EE[6], EE[7]))), mE("texSubImage2D", (EE => 7 === EE.length ? KE(EE[6], EE[4], EE[5]) : gE(EE[8], EE[4], EE[5], 1, EE[6], EE[7]))), mE("texImage3D", (EE => gE(EE[9], EE[3], EE[4], EE[5], EE[7], EE[8]))), mE("texSubImage3D", (EE => gE(EE[10], EE[5], EE[6], EE[7], EE[8], EE[9]))), mE("compressedTexImage2D", (EE => WE(EE[6], EE[3], EE[4]))), mE("compressedTexSubImage2D", (EE => WE(EE[7], EE[4], EE[5]))), mE("bufferData", (EE => "number" === typeof EE[1] ? xE(0, EE[1]) : xE(EE[1], 0, EE[3], EE[4]))), mE("bufferSubData", (EE => xE(EE[2], 0, EE[3], EE[4])))
      }
      uploaded(EE, mE, XE, uE, OE) {
        if (this.frame.allocBytes += XE.alloc, 0 !== XE.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += XE.bytes, this.pass.upBytes += XE.bytes, XE.bytes >= 65536 || OE >= 10) {
            const pE = this.tagOf(EE, mE[0]);
            this.ups.push([wE(uE), pE, XE.kind ? `${EE}:${XE.kind}` : EE, XE.w, XE.h, XE.bytes, wE(OE)])
          }
          var pE;
          if (XE.bytes >= 1048576) null === (pE = this.onBigUpload) || void 0 === pE || pE.call(this)
        }
      }
      tagOf(EE, mE) {
        let XE;
        if (EE.startsWith("buffer")) XE = mE !== lE.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(mE) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const EE = mE > lE.j.TEXTURE_CUBE_MAP && mE <= lE.j.TEXTURE_CUBE_MAP + 7 ? lE.j.TEXTURE_CUBE_MAP : mE;
          XE = this.textures.get(65536 * this.unit + EE)
        }
        return XE && this.labels.get(XE) || "?"
      }
      installLinks(EE, mE) {
        mE("shaderSource", ((EE, mE) => {
          let [XE, uE] = mE;
          "string" === typeof uE && this.sources.set(XE, uE)
        })), mE("attachShader", ((EE, mE) => {
          var XE;
          let [uE, OE] = mE;
          const pE = null !== (XE = this.attached.get(uE)) && void 0 !== XE ? XE : [];
          pE.push(OE), this.attached.set(uE, pE)
        })), mE("linkProgram", ((EE, mE) => {
          var XE;
          let [uE] = mE;
          const OE = null !== (XE = this.programs.get(uE)) && void 0 !== XE ? XE : {
            id: this.nextProgram++,
            name: this.nameOf(uE),
            link: null
          };
          this.programs.set(uE, OE), OE.link && null === OE.link[YE] && this.linksPending--, OE.link = [OE.id, OE.name, wE(this.now()), null, null, 0, null], this.linksPending++, this.links.push(OE.link)
        })), aE(EE, "getProgramParameter", ((EE, mE, XE) => {
          var uE;
          const OE = mE[1] === lE.j.LINK_STATUS && this.counted(EE) ? this.programs.get(mE[0]) : void 0;
          if (null !== (null === OE || void 0 === OE || null === (uE = OE.link) || void 0 === uE ? void 0 : uE[YE])) return (0, UE.i)(XE, EE, mE);
          const pE = this.now(),
            DE = (0, UE.i)(XE, EE, mE),
            qE = this.now(),
            CE = OE.link;
          return CE[YE] = wE(qE), CE[kE] = wE(qE - pE), CE[rE] = null === CE[ZE] ? 0 : 1, this.linksPending--, DE
        }))
      }
      nameOf(EE) {
        for (const OE of null !== (mE = this.attached.get(EE)) && void 0 !== mE ? mE : []) {
          var mE, XE, uE;
          const EE = null === (XE = lE.D.exec(null !== (uE = this.sources.get(OE)) && void 0 !== uE ? uE : "")) || void 0 === XE ? void 0 : XE[1];
          if (EE) return EE
        }
        return "?"
      }
    }

    function aE(EE, mE, XE) {
      (0, UE.k)(EE, mE, (EE => function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        return XE(this, uE, EE)
      }))
    }
    const tE = 37143;
    class Em {
      constructor(EE) {
        this.fenceSync = EE, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(EE, mE, XE) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const uE = this.fenceSync(EE);
        return null === uE ? (this.skipped++, !1) : (this.pending.push({
          gl: EE,
          sync: uE,
          row: mE,
          doneCol: XE
        }), !0)
      }
      poll(EE, mE) {
        if (0 === this.pending.length) return;
        this.polls++;
        const XE = null === mE || EE - mE > 8;
        let uE = 0;
        for (const OE of this.pending) {
          if (OE.gl.isContextLost()) {
            uE++;
            continue
          }
          const mE = OE.gl.getSyncParameter(OE.sync, 37140);
          if (37144 === mE) break;
          37145 === mE ? (OE.row[OE.doneCol] = wE(EE), OE.row[OE.doneCol + 1] = XE ? 1 : 0, XE && this.lateDone++, OE.gl.deleteSync(OE.sync), uE++) : (OE.row[OE.doneCol + 1] = -1, uE++)
        }
        this.pending.splice(0, uE)
      }
      dropAll() {
        for (const EE of this.pending) EE.gl.isContextLost() || EE.gl.deleteSync(EE.sync);
        this.pending.length = 0
      }
    }

    function mm(EE) {
      return mE => {
        Reflect.apply(EE, mE, [])
      }
    }
    const Xm = ["due", "ran", "n"];
    class um {
      constructor(EE, mE) {
        this.clock = EE, this.Ry = mE, this.rows = new NE(Xm, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.KI = () => {
          const EE = this.clock.now();
          this.keep(this.due, EE);
          const mE = this.lastRan;
          this.lastRan = EE, this.Ry(EE, mE), EE >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(EE) {
        this.stopAtMs = EE, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(EE) {
        this.stopAtMs = EE
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.KI, 4)
      }
      keep(EE, mE) {
        const XE = mE - EE <= 2;
        if (XE && null !== this.run) return this.run[1] = wE(mE), void this.run[2]++;
        const uE = [wE(EE), wE(mE), 1];
        this.run = this.rows.push(uE) && XE ? uE : null
      }
    }
    var Om = XE(1747);
    const pm = 40,
      lm = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Um = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Dm extends NE {
      constructor() {
        super(lm, 6e3), this.scriptCols = Um, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function qm(EE) {
      const mE = String(null !== EE && void 0 !== EE ? EE : ""),
        XE = mE.search(/[?#]/);
      return (XE < 0 ? mE : mE.slice(0, XE)).slice(0, 300)
    }

    function Cm(EE) {
      const mE = String(null !== EE && void 0 !== EE ? EE : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(mE) ? qm(mE) : mE).slice(0, 200)
    }

    function Im(EE) {
      return "number" === typeof EE ? wE(EE) : null
    }

    function cm() {
      const EE = new Dm;
      return EE.supported = null !== (0, Om.e)("long-animation-frame", (mE => {
        EE.push(function(EE) {
          const mE = Array.from(EE.scripts);
          return [Im(EE.startTime), Im(EE.duration), Im(EE.blockingDuration), Im(EE.renderStart), Im(EE.styleAndLayoutStart), Math.max(0, mE.length - pm), mE.slice(0, pm).map((EE => {
            var mE, XE, uE, OE;
            return [String(null !== (mE = EE.name) && void 0 !== mE ? mE : "").slice(0, 80), Cm(EE.invoker), String(null !== (XE = EE.invokerType) && void 0 !== XE ? XE : ""), qm(EE.sourceURL), String(null !== (uE = EE.sourceFunctionName) && void 0 !== uE ? uE : "").slice(0, 120), null !== (OE = EE.sourceCharPosition) && void 0 !== OE ? OE : null, Im(EE.startTime), Im(EE.executionStart), Im(EE.duration), Im(EE.forcedStyleAndLayoutDuration), Im(EE.pauseDuration)]
          }))]
        }(mE))
      })), EE
    }
    const Lm = 12e4,
      Mm = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      em = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Am = FE(Mm, "sub"),
      Pm = FE(Mm, "done"),
      om = FE(em, "f"),
      Jm = FE(em, "done");
    class Tm {
      constructor(EE, mE, XE, uE, OE) {
        this.gl = EE, this.clock = XE, this.options = OE, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.KI = (EE, mE) => {
          this.fences.poll(EE, mE), null !== this.until && EE >= this.until && this.endCapture()
        }, this.targetSwitch = EE => {
          if (null === this.until || EE !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const mE = this.gl.pass;
          if (mE.draws + mE.clears + mE.upBytes === 0 || EE.isContextLost()) return;
          const XE = [null, this.segsThisFrame.length, wE(this.clock.now()), null, null, mE.draws, mE.newPipes, mE.upBytes];
          this.fences.put(EE, XE, Jm) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(XE), this.record.segs.push(XE))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Em(mE), this.heartbeat = new um(XE, this.KI), EE.onTargetSwitch = this.targetSwitch, EE.onBigUpload = this.bigUpload;
        const pE = this.fences;
        this.record = {
          version: 1,
          segFences: OE.segFences,
          get labelled() {
            return EE.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new NE(Mm, 12e3),
          segs: new NE(em, 4e4),
          ups: EE.ups,
          pipes: EE.pipes,
          links: EE.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return pE.polls
            },
            get lateN() {
              return pE.lateDone
            },
            get skipped() {
              return pE.skipped
            }
          },
          loaf: uE
        }
      }
      joined() {
        const EE = this.clock.now();
        this.record.joined.push(wE(EE)), this.setUntil(EE + Lm), this.heartbeat.start(EE + Lm)
      }
      view() {
        const EE = this.clock.now();
        this.record.view = wE(EE), this.framesSinceView = 0, null !== this.until && (this.setUntil(EE + 25e3), this.heartbeat.stopAt(EE + 25e3))
      }
      frame(EE, mE) {
        const XE = this.gl.takeFrame(),
          OE = this.gl.main,
          pE = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const lE = EE.headerWord(uE.W.FrameIndex);
        for (const uE of pE) uE[om] = lE;
        if (null === this.until) return void this.gl.resetPass();
        const UE = EE.headerWord(uE.W.Pacing) & uE.mb.AheadMask,
          DE = [lE, wE(mE), null, null, null, XE.draws, XE.binds, XE.newPipes, XE.upCalls];
        DE.push(XE.upBytes, XE.allocBytes, XE.readbacks, this.gl.linksPending, UE);
        if ((XE.draws + XE.clears + XE.upCalls + XE.binds > 0 || this.uploadOwed) && null !== OE && !OE.isContextLost()) {
          const EE = wE(this.clock.now());
          this.fences.put(OE, DE, Pm) && (DE[Am] = EE, this.lastFenced = DE, XE.flushes > 0 && this.options.flush(OE))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(DE)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(EE) {
        this.until = EE, this.record.until = wE(EE)
      }
      watched() {
        if (null === this.watchedNow) {
          const EE = null !== this.framesSinceView && this.framesSinceView < 300,
            mE = this.lastFenced,
            XE = null === mE || void 0 === mE ? void 0 : mE[Am],
            uE = null !== mE && null === mE[Pm] && "number" === typeof XE && this.clock.now() - XE >= 100;
          this.watchedNow = EE || uE
        }
        return this.watchedNow
      }
    }
    let ym = null;

    function bm() {
      if (null !== ym) return ym;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, pE.d)().stallLabels = "1";
      const EE = WebGL2RenderingContext.prototype,
        mE = (XE = EE.fenceSync, EE => Reflect.apply(XE, EE, [tE, 0]));
      var XE;
      const uE = {
          flush: mm(EE.flush),
          segFences: "0" !== (0, OE.g)("stallSegs")
        },
        lE = new dE;
      lE.install(EE);
      const UE = {
        now: () => performance.now(),
        setTimeout: (EE, mE) => window.setTimeout(EE, mE),
        clearTimeout: EE => {
          window.clearTimeout(EE)
        }
      };
      return ym = new Tm(lE, mE, UE, cm(), uE), window.bloxdStall = ym.record, ym
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);