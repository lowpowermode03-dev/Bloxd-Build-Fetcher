export const id = 77;
export const ids = [77];
export const modules = {
  8268: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => lm,
      E: () => Dm,
      G: () => km,
      J: () => pm,
      N: () => Mm,
      Q: () => qm,
      U: () => Nm,
      W: () => Am,
      _: () => Im,
      bb: () => sm,
      d: () => Pm,
      g: () => Lm,
      i: () => Fm,
      j: () => dm,
      n: () => Rm,
      q: () => Bm,
      s: () => hm,
      u: () => bm,
      w: () => xm,
      x: () => am
    });
    const dm = {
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
      xm = "_vs2fs_location0";

    function Am(mm) {
      return mm.replace(`\nvec3 ${xm} = vec3(0);\n`, `\nout vec3 ${xm};\n`)
    }
    const Dm = 0,
      Bm = 4,
      Pm = 6,
      Lm = [0, 1, 2, 0, 2, 3],
      Fm = 2048,
      hm = 4,
      bm = 256,
      am = 64,
      km = 268435456,
      Rm = 65536,
      lm = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Im(mm) {
      return null === mm.name ? `#${mm.id}` : `#${mm.id} ${mm.name}`
    }
    const Nm = [],
      sm = new WeakMap,
      pm = new WeakMap,
      Mm = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Km = 1;
    const Qm = new WeakMap;

    function qm(mm) {
      if (null === mm) return 0;
      let Hm = Qm.get(mm);
      return void 0 === Hm && (Hm = Km++, Qm.set(mm, Hm)), Hm
    }
  },
  8273: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      h: () => Am,
      j: () => Dm,
      m: () => Bm
    });
    var dm = Um(8276);
    const xm = 20,
      Am = 24,
      Dm = Reflect.apply;

    function Bm(mm, Hm, Um) {
      if (!mm) return;
      const xm = mm[Hm];
      if ("function" === typeof xm) {
        const Am = Um(xm);
        mm[Hm] = Am, (0, dm.n)(Am, xm)
      }
    }
  },
  56163: (mm, Hm, Um) => {
    Um.d(Hm, {
      startStallDebug: () => QH
    });
    var dm = Um(8576),
      xm = Um(2342),
      Am = Um(7604),
      Dm = Um(8268),
      Bm = Um(8273);
    const Pm = 5121,
      Lm = 5120,
      Fm = 5125,
      hm = 5124,
      bm = 5126,
      am = 32819,
      km = 32820,
      Rm = 33635,
      lm = 33640,
      Im = 35899,
      Nm = 35902,
      sm = 34042,
      pm = 36269,
      Mm = 33319,
      Km = 33320,
      Qm = 6410,
      qm = 6407,
      cm = 36248,
      Xm = 6408,
      tm = 36249,
      jm = new Map([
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

    function Zm(mm, Hm) {
      switch (Hm) {
        case am:
        case km:
        case Rm:
          return 2;
        case lm:
        case Im:
        case Nm:
        case sm:
          return 4;
        case pm:
          return 8
      }
      return (Hm === Pm || Hm === Lm ? 1 : Hm === bm || Hm === Fm || Hm === hm ? 4 : 2) * function(mm) {
        switch (mm) {
          case Mm:
          case Km:
          case Qm:
            return 2;
          case qm:
          case cm:
            return 3;
          case Xm:
          case tm:
            return 4;
          default:
            return 1
        }
      }(mm)
    }

    function Cm(mm) {
      var Hm;
      return null !== (Hm = jm.get(mm)) && void 0 !== Hm ? Hm : 4
    }

    function nm(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Am = 0;
      for (let Dm = 0; Dm < Math.max(1, Hm); Dm++) Am += Math.max(1, Um >> Dm) * Math.max(1, dm >> Dm) * xm;
      return Am * Cm(mm)
    }

    function om(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mm instanceof ArrayBuffer) return mm.byteLength;
      if (!ArrayBuffer.isView(mm)) return 0;
      const dm = "BYTES_PER_ELEMENT" in mm ? mm.BYTES_PER_ELEMENT : 1,
        xm = mm.byteLength / dm,
        Am = Um > 0 ? Um : xm - Hm;
      return Math.max(0, Am) * dm
    }

    function zm(mm) {
      return "number" === typeof mm ? mm : 0
    }

    function Jm(mm, Hm, Um, dm, xm) {
      var Am, Dm, Bm;
      const Pm = function(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm, Pm;
          if ("object" !== typeof mm || null === mm || ArrayBuffer.isView(mm)) return null;
          const Lm = null !== (Hm = null === (Um = mm.constructor) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : "image",
            Fm = mm,
            hm = null !== (dm = null !== (xm = null !== (Am = Fm.naturalWidth) && void 0 !== Am ? Am : Fm.videoWidth) && void 0 !== xm ? xm : Fm.displayWidth) && void 0 !== dm ? dm : Fm.width,
            bm = null !== (Dm = null !== (Bm = null !== (Pm = Fm.naturalHeight) && void 0 !== Pm ? Pm : Fm.videoHeight) && void 0 !== Bm ? Bm : Fm.displayHeight) && void 0 !== Dm ? Dm : Fm.height;
          return "number" !== typeof hm || "number" !== typeof bm ? null : {
            kind: Lm,
            width: hm,
            height: bm
          }
        }(mm),
        Lm = "number" === typeof dm ? dm : null !== (Am = null === Pm || void 0 === Pm ? void 0 : Pm.width) && void 0 !== Am ? Am : 0,
        Fm = "number" === typeof xm ? xm : null !== (Dm = null === Pm || void 0 === Pm ? void 0 : Pm.height) && void 0 !== Dm ? Dm : 0;
      return {
        bytes: Lm * Fm * Zm(zm(Hm), zm(Um)),
        alloc: 0,
        w: Lm,
        h: Fm,
        kind: null !== (Bm = null === Pm || void 0 === Pm ? void 0 : Pm.kind) && void 0 !== Bm ? Bm : "image"
      }
    }

    function um(mm, Hm, Um, dm, xm, Am) {
      const Dm = zm(Hm),
        Bm = zm(Um),
        Pm = Dm * Bm * Math.max(1, zm(dm)) * Zm(zm(xm), zm(Am));
      return null === mm || void 0 === mm ? {
        bytes: 0,
        alloc: Pm,
        w: Dm,
        h: Bm,
        kind: ""
      } : "number" === typeof mm ? {
        bytes: Pm,
        alloc: 0,
        w: Dm,
        h: Bm,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(mm) ? {
        bytes: Pm,
        alloc: 0,
        w: Dm,
        h: Bm,
        kind: ""
      } : Jm(mm, xm, Am, Dm, Bm)
    }

    function Tm(mm, Hm, Um) {
      return {
        bytes: "number" === typeof mm ? mm : om(mm),
        alloc: 0,
        w: zm(Hm),
        h: zm(Um),
        kind: "compressed"
      }
    }

    function em(mm, Hm, Um, dm) {
      return {
        bytes: om(mm, zm(Um), zm(dm)),
        alloc: Hm,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Sm {
      constructor(mm, Hm) {
        this.cols = mm, this.max = Hm, this.rows = [], this.dropped = 0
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

    function rm(mm, Hm) {
      return mm.indexOf(Hm)
    }

    function gm(mm) {
      return Math.round(10 * mm) / 10
    }
    const ym = 5e3,
      Em = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      Vm = ["at", "key", "pipe"],
      Wm = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Om = rm(Wm, "read"),
      fm = rm(Wm, "statusMs"),
      Gm = rm(Wm, "drawnBefore"),
      wm = rm(Wm, "firstDrawAt");
    class Ym {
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
        }, this.ups = new Sm(Em, ym), this.pipes = new Sm(Vm, ym), this.links = new Sm(Wm, ym), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const Hm = (Hm, Um) => {
          im(mm, Hm, ((mm, Hm, dm) => (this.counted(mm) && Um(mm, Hm), (0, Bm.j)(dm, mm, Hm))))
        };
        im(mm, "fenceSync", ((mm, Hm, Um) => (this.main = mm, (0, Bm.j)(Um, mm, Hm))));
        for (const Um of ["createTexture", "createBuffer"]) im(mm, Um, ((mm, Hm, Um) => {
          var dm;
          const xm = (0, Bm.j)(Um, mm, Hm),
            Am = null === (dm = window.bloxdRenderDebug) || void 0 === dm ? void 0 : dm.stallLabel;
          return null !== xm && "object" === typeof xm && Am && (this.labels.set(xm, Am), this.labelled++), xm
        }));
        Hm("activeTexture", ((mm, Hm) => {
          let [Um] = Hm;
          this.unit = Um - Dm.j.TEXTURE0
        })), Hm("bindTexture", ((mm, Hm) => {
          let [Um, dm] = Hm;
          this.frame.binds++, this.textures.set(65536 * this.unit + Um, dm)
        }));
        for (const Um of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Hm(Um, ((mm, Hm) => {
          this.frame.binds++;
          const dm = "bindBuffer" === Um ? Hm[1] : Hm[2];
          Hm[0] === Dm.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = dm : this.elements.set(this.vao, dm) : this.buffers.set(Hm[0], dm)
        }));
        Hm("bindVertexArray", ((mm, Hm) => {
          let [Um] = Hm;
          this.frame.binds++, this.vao = null !== Um && void 0 !== Um ? Um : null
        })), Hm("bindSampler", (() => {
          this.frame.binds++
        })), Hm("useProgram", ((mm, Hm) => {
          let [Um] = Hm;
          this.frame.binds++, this.program = null !== Um && void 0 !== Um ? Um : null
        })), Hm("bindFramebuffer", ((mm, Hm) => {
          let [Um, dm] = Hm;
          if (this.frame.binds++, Um !== Dm.j.FRAMEBUFFER && Um !== Dm.j.DRAW_FRAMEBUFFER) return;
          const xm = null !== dm && void 0 !== dm ? dm : null;
          var Am;
          xm !== this.drawTarget && (null === (Am = this.onTargetSwitch) || void 0 === Am || Am.call(this, mm));
          this.drawTarget = xm
        }));
        for (const Um of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Hm(Um, (() => {
          this.draw()
        }));
        for (const Um of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Hm(Um, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Hm("flush", (() => {
          this.frame.flushes++
        }));
        for (const Um of ["readPixels", "getBufferSubData"]) Hm(Um, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Hm), this.installUploads(mm), this.installLinks(mm, Hm), im(mm, "getExtension", ((mm, Hm, Um) => {
          const dm = (0, Bm.j)(Um, mm, Hm);
          return "WEBGL_multi_draw" === Hm[0] && null !== dm && "object" === typeof dm && this.wrapMultiDraw(mm, dm), dm
        }))
      }
      draw() {
        var mm, Hm;
        this.frame.draws++, this.pass.draws++;
        const Um = this.program;
        if (null === Um || this.drawn.has(Um)) return;
        this.drawn.add(Um), this.frame.newPipes++, this.pass.newPipes++;
        const dm = gm(this.now()),
          xm = this.programs.get(Um);
        null !== xm && void 0 !== xm && xm.link && null === xm.link[wm] && (xm.link[wm] = dm), this.pipes.push([dm, null !== (mm = null === xm || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : "?", null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.id) && void 0 !== Hm ? Hm : 0])
      }
      wrapMultiDraw(mm, Hm) {
        var Um = this;
        const dm = Hm;
        if (!dm.bloxdStall) {
          dm.bloxdStall = !0;
          for (const xm of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Am = dm[xm];
            "function" === typeof Am && (dm[xm] = function() {
              Um.counted(mm) && Um.draw();
              for (var dm = arguments.length, xm = new Array(dm), Dm = 0; Dm < dm; Dm++) xm[Dm] = arguments[Dm];
              return (0, Bm.j)(Am, Hm, xm)
            })
          }
        }
      }
      installAllocations(mm) {
        mm("texStorage2D", ((mm, Hm) => {
          const [, Um, dm, xm, Am] = Hm;
          this.frame.allocBytes += nm(dm, Um, xm, Am)
        })), mm("texStorage3D", ((mm, Hm) => {
          const [, Um, dm, xm, Am, Dm] = Hm;
          this.frame.allocBytes += nm(dm, Um, xm, Am, Dm)
        })), mm("renderbufferStorage", ((mm, Hm) => {
          const [, Um, dm, xm] = Hm;
          this.frame.allocBytes += dm * xm * Cm(Um)
        })), mm("renderbufferStorageMultisample", ((mm, Hm) => {
          const [, Um, dm, xm, Am] = Hm;
          this.frame.allocBytes += Math.max(1, Um) * xm * Am * Cm(dm)
        }))
      }
      installUploads(mm) {
        const Hm = (Hm, Um) => {
          im(mm, Hm, ((mm, dm, xm) => {
            if (!this.counted(mm)) return (0, Bm.j)(xm, mm, dm);
            const Am = this.now(),
              Dm = (0, Bm.j)(xm, mm, dm);
            return this.uploaded(Hm, dm, Um(dm), Am, this.now() - Am), Dm
          }))
        };
        Hm("texImage2D", (mm => 6 === mm.length ? Jm(mm[5], mm[3], mm[4]) : um(mm[8], mm[3], mm[4], 1, mm[6], mm[7]))), Hm("texSubImage2D", (mm => 7 === mm.length ? Jm(mm[6], mm[4], mm[5]) : um(mm[8], mm[4], mm[5], 1, mm[6], mm[7]))), Hm("texImage3D", (mm => um(mm[9], mm[3], mm[4], mm[5], mm[7], mm[8]))), Hm("texSubImage3D", (mm => um(mm[10], mm[5], mm[6], mm[7], mm[8], mm[9]))), Hm("compressedTexImage2D", (mm => Tm(mm[6], mm[3], mm[4]))), Hm("compressedTexSubImage2D", (mm => Tm(mm[7], mm[4], mm[5]))), Hm("bufferData", (mm => "number" === typeof mm[1] ? em(0, mm[1]) : em(mm[1], 0, mm[3], mm[4]))), Hm("bufferSubData", (mm => em(mm[2], 0, mm[3], mm[4])))
      }
      uploaded(mm, Hm, Um, dm, xm) {
        if (this.frame.allocBytes += Um.alloc, 0 !== Um.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Um.bytes, this.pass.upBytes += Um.bytes, Um.bytes >= 65536 || xm >= 10) {
            const Am = this.tagOf(mm, Hm[0]);
            this.ups.push([gm(dm), Am, Um.kind ? `${mm}:${Um.kind}` : mm, Um.w, Um.h, Um.bytes, gm(xm)])
          }
          var Am;
          if (Um.bytes >= 1048576) null === (Am = this.onBigUpload) || void 0 === Am || Am.call(this)
        }
      }
      tagOf(mm, Hm) {
        let Um;
        if (mm.startsWith("buffer")) Um = Hm !== Dm.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Hm) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const mm = Hm > Dm.j.TEXTURE_CUBE_MAP && Hm <= Dm.j.TEXTURE_CUBE_MAP + 7 ? Dm.j.TEXTURE_CUBE_MAP : Hm;
          Um = this.textures.get(65536 * this.unit + mm)
        }
        return Um && this.labels.get(Um) || "?"
      }
      installLinks(mm, Hm) {
        Hm("shaderSource", ((mm, Hm) => {
          let [Um, dm] = Hm;
          "string" === typeof dm && this.sources.set(Um, dm)
        })), Hm("attachShader", ((mm, Hm) => {
          var Um;
          let [dm, xm] = Hm;
          const Am = null !== (Um = this.attached.get(dm)) && void 0 !== Um ? Um : [];
          Am.push(xm), this.attached.set(dm, Am)
        })), Hm("linkProgram", ((mm, Hm) => {
          var Um;
          let [dm] = Hm;
          const xm = null !== (Um = this.programs.get(dm)) && void 0 !== Um ? Um : {
            id: this.nextProgram++,
            name: this.nameOf(dm),
            link: null
          };
          this.programs.set(dm, xm), xm.link && null === xm.link[Om] && this.linksPending--, xm.link = [xm.id, xm.name, gm(this.now()), null, null, 0, null], this.linksPending++, this.links.push(xm.link)
        })), im(mm, "getProgramParameter", ((mm, Hm, Um) => {
          var dm;
          const xm = Hm[1] === Dm.j.LINK_STATUS && this.counted(mm) ? this.programs.get(Hm[0]) : void 0;
          if (null !== (null === xm || void 0 === xm || null === (dm = xm.link) || void 0 === dm ? void 0 : dm[Om])) return (0, Bm.j)(Um, mm, Hm);
          const Am = this.now(),
            Pm = (0, Bm.j)(Um, mm, Hm),
            Lm = this.now(),
            Fm = xm.link;
          return Fm[Om] = gm(Lm), Fm[fm] = gm(Lm - Am), Fm[Gm] = null === Fm[wm] ? 0 : 1, this.linksPending--, Pm
        }))
      }
      nameOf(mm) {
        for (const xm of null !== (Hm = this.attached.get(mm)) && void 0 !== Hm ? Hm : []) {
          var Hm, Um, dm;
          const mm = null === (Um = Dm.A.exec(null !== (dm = this.sources.get(xm)) && void 0 !== dm ? dm : "")) || void 0 === Um ? void 0 : Um[1];
          if (mm) return mm
        }
        return "?"
      }
    }

    function im(mm, Hm, Um) {
      (0, Bm.m)(mm, Hm, (mm => function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        return Um(this, dm, mm)
      }))
    }
    const mH = 37143;
    class HH {
      constructor(mm) {
        this.fenceSync = mm, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(mm, Hm, Um) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const dm = this.fenceSync(mm);
        return null === dm ? (this.skipped++, !1) : (this.pending.push({
          gl: mm,
          sync: dm,
          row: Hm,
          doneCol: Um
        }), !0)
      }
      poll(mm, Hm) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Um = null === Hm || mm - Hm > 8;
        let dm = 0;
        for (const xm of this.pending) {
          if (xm.gl.isContextLost()) {
            dm++;
            continue
          }
          const Hm = xm.gl.getSyncParameter(xm.sync, 37140);
          if (37144 === Hm) break;
          37145 === Hm ? (xm.row[xm.doneCol] = gm(mm), xm.row[xm.doneCol + 1] = Um ? 1 : 0, Um && this.lateDone++, xm.gl.deleteSync(xm.sync), dm++) : (xm.row[xm.doneCol + 1] = -1, dm++)
        }
        this.pending.splice(0, dm)
      }
      dropAll() {
        for (const mm of this.pending) mm.gl.isContextLost() || mm.gl.deleteSync(mm.sync);
        this.pending.length = 0
      }
    }

    function UH(mm) {
      return Hm => {
        Reflect.apply(mm, Hm, [])
      }
    }
    const dH = ["due", "ran", "n"];
    class xH {
      constructor(mm, Hm) {
        this.clock = mm, this.qN = Hm, this.rows = new Sm(dH, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Rb = () => {
          const mm = this.clock.now();
          this.keep(this.due, mm);
          const Hm = this.lastRan;
          this.lastRan = mm, this.qN(mm, Hm), mm >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Rb, 4)
      }
      keep(mm, Hm) {
        const Um = Hm - mm <= 2;
        if (Um && null !== this.run) return this.run[1] = gm(Hm), void this.run[2]++;
        const dm = [gm(mm), gm(Hm), 1];
        this.run = this.rows.push(dm) && Um ? dm : null
      }
    }
    var AH = Um(1673);
    const DH = 40,
      BH = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      PH = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class LH extends Sm {
      constructor() {
        super(BH, 6e3), this.scriptCols = PH, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function FH(mm) {
      const Hm = String(null !== mm && void 0 !== mm ? mm : ""),
        Um = Hm.search(/[?#]/);
      return (Um < 0 ? Hm : Hm.slice(0, Um)).slice(0, 300)
    }

    function hH(mm) {
      const Hm = String(null !== mm && void 0 !== mm ? mm : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Hm) ? FH(Hm) : Hm).slice(0, 200)
    }

    function bH(mm) {
      return "number" === typeof mm ? gm(mm) : null
    }

    function aH() {
      const mm = new LH;
      return mm.supported = null !== (0, AH.e)("long-animation-frame", (Hm => {
        mm.push(function(mm) {
          const Hm = Array.from(mm.scripts);
          return [bH(mm.startTime), bH(mm.duration), bH(mm.blockingDuration), bH(mm.renderStart), bH(mm.styleAndLayoutStart), Math.max(0, Hm.length - DH), Hm.slice(0, DH).map((mm => {
            var Hm, Um, dm, xm;
            return [String(null !== (Hm = mm.name) && void 0 !== Hm ? Hm : "").slice(0, 80), hH(mm.invoker), String(null !== (Um = mm.invokerType) && void 0 !== Um ? Um : ""), FH(mm.sourceURL), String(null !== (dm = mm.sourceFunctionName) && void 0 !== dm ? dm : "").slice(0, 120), null !== (xm = mm.sourceCharPosition) && void 0 !== xm ? xm : null, bH(mm.startTime), bH(mm.executionStart), bH(mm.duration), bH(mm.forcedStyleAndLayoutDuration), bH(mm.pauseDuration)]
          }))]
        }(Hm))
      })), mm
    }
    const kH = 12e4,
      RH = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      lH = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      IH = rm(RH, "sub"),
      NH = rm(RH, "done"),
      sH = rm(lH, "f"),
      pH = rm(lH, "done");
    class MH {
      constructor(mm, Hm, Um, dm, xm) {
        this.gl = mm, this.clock = Um, this.options = xm, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Rb = (mm, Hm) => {
          this.fences.poll(mm, Hm), null !== this.until && mm >= this.until && this.endCapture()
        }, this.targetSwitch = mm => {
          if (null === this.until || mm !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Hm = this.gl.pass;
          if (Hm.draws + Hm.clears + Hm.upBytes === 0 || mm.isContextLost()) return;
          const Um = [null, this.segsThisFrame.length, gm(this.clock.now()), null, null, Hm.draws, Hm.newPipes, Hm.upBytes];
          this.fences.put(mm, Um, pH) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Um), this.record.segs.push(Um))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new HH(Hm), this.heartbeat = new xH(Um, this.Rb), mm.onTargetSwitch = this.targetSwitch, mm.onBigUpload = this.bigUpload;
        const Am = this.fences;
        this.record = {
          version: 1,
          segFences: xm.segFences,
          get labelled() {
            return mm.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Sm(RH, 12e3),
          segs: new Sm(lH, 4e4),
          ups: mm.ups,
          pipes: mm.pipes,
          links: mm.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Am.polls
            },
            get lateN() {
              return Am.lateDone
            },
            get skipped() {
              return Am.skipped
            }
          },
          loaf: dm
        }
      }
      joined() {
        const mm = this.clock.now();
        this.record.joined.push(gm(mm)), this.setUntil(mm + kH), this.heartbeat.start(mm + kH)
      }
      view() {
        const mm = this.clock.now();
        this.record.view = gm(mm), this.framesSinceView = 0, null !== this.until && (this.setUntil(mm + 25e3), this.heartbeat.stopAt(mm + 25e3))
      }
      frame(mm, Hm) {
        const Um = this.gl.takeFrame(),
          xm = this.gl.main,
          Am = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Dm = mm.headerWord(dm.eb.FrameIndex);
        for (const dm of Am) dm[sH] = Dm;
        if (null === this.until) return void this.gl.resetPass();
        const Bm = mm.headerWord(dm.eb.Pacing) & dm.Bb.AheadMask,
          Pm = [Dm, gm(Hm), null, null, null, Um.draws, Um.binds, Um.newPipes, Um.upCalls];
        Pm.push(Um.upBytes, Um.allocBytes, Um.readbacks, this.gl.linksPending, Bm);
        if ((Um.draws + Um.clears + Um.upCalls + Um.binds > 0 || this.uploadOwed) && null !== xm && !xm.isContextLost()) {
          const mm = gm(this.clock.now());
          this.fences.put(xm, Pm, NH) && (Pm[IH] = mm, this.lastFenced = Pm, Um.flushes > 0 && this.options.flush(xm))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Pm)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(mm) {
        this.until = mm, this.record.until = gm(mm)
      }
      watched() {
        if (null === this.watchedNow) {
          const mm = null !== this.framesSinceView && this.framesSinceView < 300,
            Hm = this.lastFenced,
            Um = null === Hm || void 0 === Hm ? void 0 : Hm[IH],
            dm = null !== Hm && null === Hm[NH] && "number" === typeof Um && this.clock.now() - Um >= 100;
          this.watchedNow = mm || dm
        }
        return this.watchedNow
      }
    }
    let KH = null;

    function QH() {
      if (null !== KH) return KH;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Am.c)().stallLabels = "1";
      const mm = WebGL2RenderingContext.prototype,
        Hm = (Um = mm.fenceSync, mm => Reflect.apply(Um, mm, [mH, 0]));
      var Um;
      const dm = {
          flush: UH(mm.flush),
          segFences: "0" !== (0, xm.n)("stallSegs")
        },
        Dm = new Ym;
      Dm.install(mm);
      const Bm = {
        now: () => performance.now(),
        setTimeout: (mm, Hm) => window.setTimeout(mm, Hm),
        clearTimeout: mm => {
          window.clearTimeout(mm)
        }
      };
      return KH = new MH(Dm, Hm, Bm, aH(), dm), window.bloxdStall = KH.record, KH
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);