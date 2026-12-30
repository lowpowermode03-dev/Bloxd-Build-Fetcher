export const id = 77;
export const ids = [77];
export const modules = {
  8256: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Dm,
      D: () => nm,
      H: () => bm,
      J: () => Jm,
      M: () => Am,
      Q: () => om,
      S: () => Pm,
      T: () => Om,
      U: () => um,
      W: () => tm,
      b: () => Ym,
      c: () => cm,
      e: () => Km,
      i: () => am,
      m: () => Vm,
      o: () => gm,
      p: () => ym,
      q: () => em,
      u: () => Xm,
      y: () => Fm
    });
    const am = {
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
      Xm = "_vs2fs_location0";

    function Om(mm) {
      return mm.replace(`\nvec3 ${Xm} = vec3(0);\n`, `\nout vec3 ${Xm};\n`)
    }
    const nm = 0,
      gm = 4,
      Ym = 6,
      cm = [0, 1, 2, 0, 2, 3],
      Km = 2048,
      ym = 4,
      em = 256,
      Fm = 64,
      bm = 268435456,
      Vm = 65536,
      Dm = /^#version [^\n]*\/\/ program (\S+)$/m;

    function um(mm) {
      return null === mm.name ? `#${mm.id}` : `#${mm.id} ${mm.name}`
    }
    const Pm = [],
      tm = new WeakMap,
      Jm = new WeakMap,
      Am = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Zm = 1;
    const km = new WeakMap;

    function om(mm) {
      if (null === mm) return 0;
      let xm = km.get(mm);
      return void 0 === xm && (xm = Zm++, km.set(mm, xm)), xm
    }
  },
  8262: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      h: () => Om,
      i: () => nm,
      j: () => gm
    });
    var am = Qm(8265);
    const Xm = 20,
      Om = 24,
      nm = Reflect.apply;

    function gm(mm, xm, Qm) {
      if (!mm) return;
      const Xm = mm[xm];
      if ("function" === typeof Xm) {
        const Om = Qm(Xm);
        mm[xm] = Om, (0, am.m)(Om, Xm)
      }
    }
  },
  55905: (mm, xm, Qm) => {
    Qm.d(xm, {
      startStallDebug: () => Zx
    });
    var am = Qm(8532),
      Xm = Qm(2338),
      Om = Qm(7614),
      nm = Qm(8256),
      gm = Qm(8262);
    const Ym = 5121,
      cm = 5120,
      Km = 5125,
      ym = 5124,
      em = 5126,
      Fm = 32819,
      bm = 32820,
      Vm = 33635,
      Dm = 33640,
      um = 35899,
      Pm = 35902,
      tm = 34042,
      Jm = 36269,
      Am = 33319,
      Zm = 33320,
      km = 6410,
      om = 6407,
      Sm = 36248,
      Tm = 6408,
      rm = 36249,
      dm = new Map([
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

    function sm(mm, xm) {
      switch (xm) {
        case Fm:
        case bm:
        case Vm:
          return 2;
        case Dm:
        case um:
        case Pm:
        case tm:
          return 4;
        case Jm:
          return 8
      }
      return (xm === Ym || xm === cm ? 1 : xm === em || xm === Km || xm === ym ? 4 : 2) * function(mm) {
        switch (mm) {
          case Am:
          case Zm:
          case km:
            return 2;
          case om:
          case Sm:
            return 3;
          case Tm:
          case rm:
            return 4;
          default:
            return 1
        }
      }(mm)
    }

    function Gm(mm) {
      var xm;
      return null !== (xm = dm.get(mm)) && void 0 !== xm ? xm : 4
    }

    function fm(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Om = 0;
      for (let nm = 0; nm < Math.max(1, xm); nm++) Om += Math.max(1, Qm >> nm) * Math.max(1, am >> nm) * Xm;
      return Om * Gm(mm)
    }

    function hm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mm instanceof ArrayBuffer) return mm.byteLength;
      if (!ArrayBuffer.isView(mm)) return 0;
      const am = "BYTES_PER_ELEMENT" in mm ? mm.BYTES_PER_ELEMENT : 1,
        Xm = mm.byteLength / am,
        Om = Qm > 0 ? Qm : Xm - xm;
      return Math.max(0, Om) * am
    }

    function Um(mm) {
      return "number" === typeof mm ? mm : 0
    }

    function Nm(mm, xm, Qm, am, Xm) {
      var Om, nm, gm;
      const Ym = function(mm) {
          var xm, Qm, am, Xm, Om, nm, gm, Ym;
          if ("object" !== typeof mm || null === mm || ArrayBuffer.isView(mm)) return null;
          const cm = null !== (xm = null === (Qm = mm.constructor) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : "image",
            Km = mm,
            ym = null !== (am = null !== (Xm = null !== (Om = Km.naturalWidth) && void 0 !== Om ? Om : Km.videoWidth) && void 0 !== Xm ? Xm : Km.displayWidth) && void 0 !== am ? am : Km.width,
            em = null !== (nm = null !== (gm = null !== (Ym = Km.naturalHeight) && void 0 !== Ym ? Ym : Km.videoHeight) && void 0 !== gm ? gm : Km.displayHeight) && void 0 !== nm ? nm : Km.height;
          return "number" !== typeof ym || "number" !== typeof em ? null : {
            kind: cm,
            width: ym,
            height: em
          }
        }(mm),
        cm = "number" === typeof am ? am : null !== (Om = null === Ym || void 0 === Ym ? void 0 : Ym.width) && void 0 !== Om ? Om : 0,
        Km = "number" === typeof Xm ? Xm : null !== (nm = null === Ym || void 0 === Ym ? void 0 : Ym.height) && void 0 !== nm ? nm : 0;
      return {
        bytes: cm * Km * sm(Um(xm), Um(Qm)),
        alloc: 0,
        w: cm,
        h: Km,
        kind: null !== (gm = null === Ym || void 0 === Ym ? void 0 : Ym.kind) && void 0 !== gm ? gm : "image"
      }
    }

    function wm(mm, xm, Qm, am, Xm, Om) {
      const nm = Um(xm),
        gm = Um(Qm),
        Ym = nm * gm * Math.max(1, Um(am)) * sm(Um(Xm), Um(Om));
      return null === mm || void 0 === mm ? {
        bytes: 0,
        alloc: Ym,
        w: nm,
        h: gm,
        kind: ""
      } : "number" === typeof mm ? {
        bytes: Ym,
        alloc: 0,
        w: nm,
        h: gm,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(mm) ? {
        bytes: Ym,
        alloc: 0,
        w: nm,
        h: gm,
        kind: ""
      } : Nm(mm, Xm, Om, nm, gm)
    }

    function Im(mm, xm, Qm) {
      return {
        bytes: "number" === typeof mm ? mm : hm(mm),
        alloc: 0,
        w: Um(xm),
        h: Um(Qm),
        kind: "compressed"
      }
    }

    function Em(mm, xm, Qm, am) {
      return {
        bytes: hm(mm, Um(Qm), Um(am)),
        alloc: xm,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Bm {
      constructor(mm, xm) {
        this.cols = mm, this.max = xm, this.rows = [], this.dropped = 0
      }
      push(mm) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(mm), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function pm(mm, xm) {
      return mm.indexOf(xm)
    }

    function lm(mm) {
      return Math.round(10 * mm) / 10
    }
    const Mm = 5e3,
      im = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      Wm = ["at", "key", "pipe"],
      jm = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      qm = pm(jm, "read"),
      zm = pm(jm, "statusMs"),
      Lm = pm(jm, "drawnBefore"),
      Cm = pm(jm, "firstDrawAt");
    class Rm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = mm, this.frame = {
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
        }, this.ups = new Bm(im, Mm), this.pipes = new Bm(Wm, Mm), this.links = new Bm(jm, Mm), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(mm) {
        return null === this.main || mm === this.main
      }
      takeFrame() {
        const mm = this.frame;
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
        }, mm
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
      install(mm) {
        const xm = (xm, Qm) => {
          Hm(mm, xm, ((mm, xm, am) => (this.counted(mm) && Qm(mm, xm), (0, gm.i)(am, mm, xm))))
        };
        Hm(mm, "fenceSync", ((mm, xm, Qm) => (this.main = mm, (0, gm.i)(Qm, mm, xm))));
        for (const Qm of ["createTexture", "createBuffer"]) Hm(mm, Qm, ((mm, xm, Qm) => {
          var am;
          const Xm = (0, gm.i)(Qm, mm, xm),
            Om = null === (am = window.bloxdRenderDebug) || void 0 === am ? void 0 : am.stallLabel;
          return null !== Xm && "object" === typeof Xm && Om && (this.labels.set(Xm, Om), this.labelled++), Xm
        }));
        xm("activeTexture", ((mm, xm) => {
          let [Qm] = xm;
          this.unit = Qm - nm.i.TEXTURE0
        })), xm("bindTexture", ((mm, xm) => {
          let [Qm, am] = xm;
          this.frame.binds++, this.textures.set(65536 * this.unit + Qm, am)
        }));
        for (const Qm of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) xm(Qm, ((mm, xm) => {
          this.frame.binds++;
          const am = "bindBuffer" === Qm ? xm[1] : xm[2];
          xm[0] === nm.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = am : this.elements.set(this.vao, am) : this.buffers.set(xm[0], am)
        }));
        xm("bindVertexArray", ((mm, xm) => {
          let [Qm] = xm;
          this.frame.binds++, this.vao = null !== Qm && void 0 !== Qm ? Qm : null
        })), xm("bindSampler", (() => {
          this.frame.binds++
        })), xm("useProgram", ((mm, xm) => {
          let [Qm] = xm;
          this.frame.binds++, this.program = null !== Qm && void 0 !== Qm ? Qm : null
        })), xm("bindFramebuffer", ((mm, xm) => {
          let [Qm, am] = xm;
          if (this.frame.binds++, Qm !== nm.i.FRAMEBUFFER && Qm !== nm.i.DRAW_FRAMEBUFFER) return;
          const Xm = null !== am && void 0 !== am ? am : null;
          var Om;
          Xm !== this.drawTarget && (null === (Om = this.onTargetSwitch) || void 0 === Om || Om.call(this, mm));
          this.drawTarget = Xm
        }));
        for (const Qm of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) xm(Qm, (() => {
          this.draw()
        }));
        for (const Qm of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) xm(Qm, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        xm("flush", (() => {
          this.frame.flushes++
        }));
        for (const Qm of ["readPixels", "getBufferSubData"]) xm(Qm, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(xm), this.installUploads(mm), this.installLinks(mm, xm), Hm(mm, "getExtension", ((mm, xm, Qm) => {
          const am = (0, gm.i)(Qm, mm, xm);
          return "WEBGL_multi_draw" === xm[0] && null !== am && "object" === typeof am && this.wrapMultiDraw(mm, am), am
        }))
      }
      draw() {
        var mm, xm;
        this.frame.draws++, this.pass.draws++;
        const Qm = this.program;
        if (null === Qm || this.drawn.has(Qm)) return;
        this.drawn.add(Qm), this.frame.newPipes++, this.pass.newPipes++;
        const am = lm(this.now()),
          Xm = this.programs.get(Qm);
        null !== Xm && void 0 !== Xm && Xm.link && null === Xm.link[Cm] && (Xm.link[Cm] = am), this.pipes.push([am, null !== (mm = null === Xm || void 0 === Xm ? void 0 : Xm.name) && void 0 !== mm ? mm : "?", null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.id) && void 0 !== xm ? xm : 0])
      }
      wrapMultiDraw(mm, xm) {
        var Qm = this;
        const am = xm;
        if (!am.bloxdStall) {
          am.bloxdStall = !0;
          for (const Xm of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Om = am[Xm];
            "function" === typeof Om && (am[Xm] = function() {
              Qm.counted(mm) && Qm.draw();
              for (var am = arguments.length, Xm = new Array(am), nm = 0; nm < am; nm++) Xm[nm] = arguments[nm];
              return (0, gm.i)(Om, xm, Xm)
            })
          }
        }
      }
      installAllocations(mm) {
        mm("texStorage2D", ((mm, xm) => {
          const [, Qm, am, Xm, Om] = xm;
          this.frame.allocBytes += fm(am, Qm, Xm, Om)
        })), mm("texStorage3D", ((mm, xm) => {
          const [, Qm, am, Xm, Om, nm] = xm;
          this.frame.allocBytes += fm(am, Qm, Xm, Om, nm)
        })), mm("renderbufferStorage", ((mm, xm) => {
          const [, Qm, am, Xm] = xm;
          this.frame.allocBytes += am * Xm * Gm(Qm)
        })), mm("renderbufferStorageMultisample", ((mm, xm) => {
          const [, Qm, am, Xm, Om] = xm;
          this.frame.allocBytes += Math.max(1, Qm) * Xm * Om * Gm(am)
        }))
      }
      installUploads(mm) {
        const xm = (xm, Qm) => {
          Hm(mm, xm, ((mm, am, Xm) => {
            if (!this.counted(mm)) return (0, gm.i)(Xm, mm, am);
            const Om = this.now(),
              nm = (0, gm.i)(Xm, mm, am);
            return this.uploaded(xm, am, Qm(am), Om, this.now() - Om), nm
          }))
        };
        xm("texImage2D", (mm => 6 === mm.length ? Nm(mm[5], mm[3], mm[4]) : wm(mm[8], mm[3], mm[4], 1, mm[6], mm[7]))), xm("texSubImage2D", (mm => 7 === mm.length ? Nm(mm[6], mm[4], mm[5]) : wm(mm[8], mm[4], mm[5], 1, mm[6], mm[7]))), xm("texImage3D", (mm => wm(mm[9], mm[3], mm[4], mm[5], mm[7], mm[8]))), xm("texSubImage3D", (mm => wm(mm[10], mm[5], mm[6], mm[7], mm[8], mm[9]))), xm("compressedTexImage2D", (mm => Im(mm[6], mm[3], mm[4]))), xm("compressedTexSubImage2D", (mm => Im(mm[7], mm[4], mm[5]))), xm("bufferData", (mm => "number" === typeof mm[1] ? Em(0, mm[1]) : Em(mm[1], 0, mm[3], mm[4]))), xm("bufferSubData", (mm => Em(mm[2], 0, mm[3], mm[4])))
      }
      uploaded(mm, xm, Qm, am, Xm) {
        if (this.frame.allocBytes += Qm.alloc, 0 !== Qm.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Qm.bytes, this.pass.upBytes += Qm.bytes, Qm.bytes >= 65536 || Xm >= 10) {
            const Om = this.tagOf(mm, xm[0]);
            this.ups.push([lm(am), Om, Qm.kind ? `${mm}:${Qm.kind}` : mm, Qm.w, Qm.h, Qm.bytes, lm(Xm)])
          }
          var Om;
          if (Qm.bytes >= 1048576) null === (Om = this.onBigUpload) || void 0 === Om || Om.call(this)
        }
      }
      tagOf(mm, xm) {
        let Qm;
        if (mm.startsWith("buffer")) Qm = xm !== nm.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(xm) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const mm = xm > nm.i.TEXTURE_CUBE_MAP && xm <= nm.i.TEXTURE_CUBE_MAP + 7 ? nm.i.TEXTURE_CUBE_MAP : xm;
          Qm = this.textures.get(65536 * this.unit + mm)
        }
        return Qm && this.labels.get(Qm) || "?"
      }
      installLinks(mm, xm) {
        xm("shaderSource", ((mm, xm) => {
          let [Qm, am] = xm;
          "string" === typeof am && this.sources.set(Qm, am)
        })), xm("attachShader", ((mm, xm) => {
          var Qm;
          let [am, Xm] = xm;
          const Om = null !== (Qm = this.attached.get(am)) && void 0 !== Qm ? Qm : [];
          Om.push(Xm), this.attached.set(am, Om)
        })), xm("linkProgram", ((mm, xm) => {
          var Qm;
          let [am] = xm;
          const Xm = null !== (Qm = this.programs.get(am)) && void 0 !== Qm ? Qm : {
            id: this.nextProgram++,
            name: this.nameOf(am),
            link: null
          };
          this.programs.set(am, Xm), Xm.link && null === Xm.link[qm] && this.linksPending--, Xm.link = [Xm.id, Xm.name, lm(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Xm.link)
        })), Hm(mm, "getProgramParameter", ((mm, xm, Qm) => {
          var am;
          const Xm = xm[1] === nm.i.LINK_STATUS && this.counted(mm) ? this.programs.get(xm[0]) : void 0;
          if (null !== (null === Xm || void 0 === Xm || null === (am = Xm.link) || void 0 === am ? void 0 : am[qm])) return (0, gm.i)(Qm, mm, xm);
          const Om = this.now(),
            Ym = (0, gm.i)(Qm, mm, xm),
            cm = this.now(),
            Km = Xm.link;
          return Km[qm] = lm(cm), Km[zm] = lm(cm - Om), Km[Lm] = null === Km[Cm] ? 0 : 1, this.linksPending--, Ym
        }))
      }
      nameOf(mm) {
        for (const Xm of null !== (xm = this.attached.get(mm)) && void 0 !== xm ? xm : []) {
          var xm, Qm, am;
          const mm = null === (Qm = nm.B.exec(null !== (am = this.sources.get(Xm)) && void 0 !== am ? am : "")) || void 0 === Qm ? void 0 : Qm[1];
          if (mm) return mm
        }
        return "?"
      }
    }

    function Hm(mm, xm, Qm) {
      (0, gm.j)(mm, xm, (mm => function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        return Qm(this, am, mm)
      }))
    }
    const mx = 37143;
    class xx {
      constructor(mm) {
        this.fenceSync = mm, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(mm, xm, Qm) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const am = this.fenceSync(mm);
        return null === am ? (this.skipped++, !1) : (this.pending.push({
          gl: mm,
          sync: am,
          row: xm,
          doneCol: Qm
        }), !0)
      }
      poll(mm, xm) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Qm = null === xm || mm - xm > 8;
        let am = 0;
        for (const Xm of this.pending) {
          if (Xm.gl.isContextLost()) {
            am++;
            continue
          }
          const xm = Xm.gl.getSyncParameter(Xm.sync, 37140);
          if (37144 === xm) break;
          37145 === xm ? (Xm.row[Xm.doneCol] = lm(mm), Xm.row[Xm.doneCol + 1] = Qm ? 1 : 0, Qm && this.lateDone++, Xm.gl.deleteSync(Xm.sync), am++) : (Xm.row[Xm.doneCol + 1] = -1, am++)
        }
        this.pending.splice(0, am)
      }
      dropAll() {
        for (const mm of this.pending) mm.gl.isContextLost() || mm.gl.deleteSync(mm.sync);
        this.pending.length = 0
      }
    }

    function Qx(mm) {
      return xm => {
        Reflect.apply(mm, xm, [])
      }
    }
    const ax = ["due", "ran", "n"];
    class Xx {
      constructor(mm, xm) {
        this.clock = mm, this.qP = xm, this.rows = new Bm(ax, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Py = () => {
          const mm = this.clock.now();
          this.keep(this.due, mm);
          const xm = this.lastRan;
          this.lastRan = mm, this.qP(mm, xm), mm >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(mm) {
        this.stopAtMs = mm, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(mm) {
        this.stopAtMs = mm
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Py, 4)
      }
      keep(mm, xm) {
        const Qm = xm - mm <= 2;
        if (Qm && null !== this.run) return this.run[1] = lm(xm), void this.run[2]++;
        const am = [lm(mm), lm(xm), 1];
        this.run = this.rows.push(am) && Qm ? am : null
      }
    }
    var Ox = Qm(1680);
    const nx = 40,
      gx = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Yx = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class vx extends Bm {
      constructor() {
        super(gx, 6e3), this.scriptCols = Yx, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function cx(mm) {
      const xm = String(null !== mm && void 0 !== mm ? mm : ""),
        Qm = xm.search(/[?#]/);
      return (Qm < 0 ? xm : xm.slice(0, Qm)).slice(0, 300)
    }

    function Kx(mm) {
      const xm = String(null !== mm && void 0 !== mm ? mm : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(xm) ? cx(xm) : xm).slice(0, 200)
    }

    function yx(mm) {
      return "number" === typeof mm ? lm(mm) : null
    }

    function ex() {
      const mm = new vx;
      return mm.supported = null !== (0, Ox.d)("long-animation-frame", (xm => {
        mm.push(function(mm) {
          const xm = Array.from(mm.scripts);
          return [yx(mm.startTime), yx(mm.duration), yx(mm.blockingDuration), yx(mm.renderStart), yx(mm.styleAndLayoutStart), Math.max(0, xm.length - nx), xm.slice(0, nx).map((mm => {
            var xm, Qm, am, Xm;
            return [String(null !== (xm = mm.name) && void 0 !== xm ? xm : "").slice(0, 80), Kx(mm.invoker), String(null !== (Qm = mm.invokerType) && void 0 !== Qm ? Qm : ""), cx(mm.sourceURL), String(null !== (am = mm.sourceFunctionName) && void 0 !== am ? am : "").slice(0, 120), null !== (Xm = mm.sourceCharPosition) && void 0 !== Xm ? Xm : null, yx(mm.startTime), yx(mm.executionStart), yx(mm.duration), yx(mm.forcedStyleAndLayoutDuration), yx(mm.pauseDuration)]
          }))]
        }(xm))
      })), mm
    }
    const Fx = 12e4,
      bx = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Vx = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Dx = pm(bx, "sub"),
      ux = pm(bx, "done"),
      Px = pm(Vx, "f"),
      tx = pm(Vx, "done");
    class Jx {
      constructor(mm, xm, Qm, am, Xm) {
        this.gl = mm, this.clock = Qm, this.options = Xm, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Py = (mm, xm) => {
          this.fences.poll(mm, xm), null !== this.until && mm >= this.until && this.endCapture()
        }, this.targetSwitch = mm => {
          if (null === this.until || mm !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const xm = this.gl.pass;
          if (xm.draws + xm.clears + xm.upBytes === 0 || mm.isContextLost()) return;
          const Qm = [null, this.segsThisFrame.length, lm(this.clock.now()), null, null, xm.draws, xm.newPipes, xm.upBytes];
          this.fences.put(mm, Qm, tx) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Qm), this.record.segs.push(Qm))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new xx(xm), this.heartbeat = new Xx(Qm, this.Py), mm.onTargetSwitch = this.targetSwitch, mm.onBigUpload = this.bigUpload;
        const Om = this.fences;
        this.record = {
          version: 1,
          segFences: Xm.segFences,
          get labelled() {
            return mm.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Bm(bx, 12e3),
          segs: new Bm(Vx, 4e4),
          ups: mm.ups,
          pipes: mm.pipes,
          links: mm.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Om.polls
            },
            get lateN() {
              return Om.lateDone
            },
            get skipped() {
              return Om.skipped
            }
          },
          loaf: am
        }
      }
      joined() {
        const mm = this.clock.now();
        this.record.joined.push(lm(mm)), this.setUntil(mm + Fx), this.heartbeat.start(mm + Fx)
      }
      view() {
        const mm = this.clock.now();
        this.record.view = lm(mm), this.framesSinceView = 0, null !== this.until && (this.setUntil(mm + 25e3), this.heartbeat.stopAt(mm + 25e3))
      }
      frame(mm, xm) {
        const Qm = this.gl.takeFrame(),
          Xm = this.gl.main,
          Om = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const nm = mm.headerWord(am.gb.FrameIndex);
        for (const am of Om) am[Px] = nm;
        if (null === this.until) return void this.gl.resetPass();
        const gm = mm.headerWord(am.gb.Pacing) & am.Db.AheadMask,
          Ym = [nm, lm(xm), null, null, null, Qm.draws, Qm.binds, Qm.newPipes, Qm.upCalls];
        Ym.push(Qm.upBytes, Qm.allocBytes, Qm.readbacks, this.gl.linksPending, gm);
        if ((Qm.draws + Qm.clears + Qm.upCalls + Qm.binds > 0 || this.uploadOwed) && null !== Xm && !Xm.isContextLost()) {
          const mm = lm(this.clock.now());
          this.fences.put(Xm, Ym, ux) && (Ym[Dx] = mm, this.lastFenced = Ym, Qm.flushes > 0 && this.options.flush(Xm))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Ym)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(mm) {
        this.until = mm, this.record.until = lm(mm)
      }
      watched() {
        if (null === this.watchedNow) {
          const mm = null !== this.framesSinceView && this.framesSinceView < 300,
            xm = this.lastFenced,
            Qm = null === xm || void 0 === xm ? void 0 : xm[Dx],
            am = null !== xm && null === xm[ux] && "number" === typeof Qm && this.clock.now() - Qm >= 100;
          this.watchedNow = mm || am
        }
        return this.watchedNow
      }
    }
    let Ax = null;

    function Zx() {
      if (null !== Ax) return Ax;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Om.f)().stallLabels = "1";
      const mm = WebGL2RenderingContext.prototype,
        xm = (Qm = mm.fenceSync, mm => Reflect.apply(Qm, mm, [mx, 0]));
      var Qm;
      const am = {
          flush: Qx(mm.flush),
          segFences: "0" !== (0, Xm.k)("stallSegs")
        },
        nm = new Rm;
      nm.install(mm);
      const gm = {
        now: () => performance.now(),
        setTimeout: (mm, xm) => window.setTimeout(mm, xm),
        clearTimeout: mm => {
          window.clearTimeout(mm)
        }
      };
      return Ax = new Jx(nm, xm, gm, ex(), am), window.bloxdStall = Ax.record, Ax
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);