export const id = 76;
export const ids = [76];
export const modules = {
  7845: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Qi,
      F: () => mi,
      H: () => Zi,
      K: () => si,
      N: () => Oi,
      Q: () => qi,
      S: () => Yi,
      U: () => Wi,
      X: () => zi,
      _: () => di,
      b: () => Gi,
      e: () => Ii,
      h: () => vi,
      l: () => ei,
      m: () => Xi,
      o: () => li,
      r: () => Si,
      u: () => Pi,
      v: () => Ri,
      z: () => Di
    });
    const ei = {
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
      Ri = "_vs2fs_location0";

    function Wi(ii) {
      return ii.replace(`\nvec3 ${Ri} = vec3(0);\n`, `\nout vec3 ${Ri};\n`)
    }
    const mi = 0,
      li = 4,
      Gi = 6,
      Ii = [0, 1, 2, 0, 2, 3],
      vi = 2048,
      Si = 4,
      Pi = 256,
      Di = 64,
      Zi = 268435456,
      Xi = 65536,
      Qi = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zi(ii) {
      return null === ii.name ? `#${ii.id}` : `#${ii.id} ${ii.name}`
    }
    const Yi = [],
      di = new WeakMap,
      si = new WeakMap,
      Oi = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let ti = 1;
    const Ti = new WeakMap;

    function qi(ii) {
      if (null === ii) return 0;
      let ui = Ti.get(ii);
      return void 0 === ui && (ui = ti++, Ti.set(ii, ui)), ui
    }
  },
  7853: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      f: () => mi,
      i: () => li
    });
    var ei = Ui(7858);
    const Ri = 20,
      Wi = 24,
      mi = Reflect.apply;

    function li(ii, ui, Ui) {
      if (!ii) return;
      const Ri = ii[ui];
      if ("function" === typeof Ri) {
        const Wi = Ui(Ri);
        ii[ui] = Wi, (0, ei.i)(Wi, Ri)
      }
    }
  },
  55529: (ii, ui, Ui) => {
    Ui.d(ui, {
      startStallDebug: () => qu
    });
    var ei = Ui(8128),
      Ri = Ui(1653),
      Wi = Ui(7254),
      mi = Ui(7845),
      li = Ui(7853);
    const Gi = 5121,
      Ii = 5120,
      vi = 5125,
      Si = 5124,
      Pi = 5126,
      Di = 32819,
      Zi = 32820,
      Xi = 33635,
      Qi = 33640,
      zi = 35899,
      Yi = 35902,
      di = 34042,
      si = 36269,
      Oi = 33319,
      ti = 33320,
      Ti = 6410,
      qi = 6407,
      gi = 36248,
      ri = 6408,
      ki = 36249,
      ji = new Map([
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

    function ni(ii, ui) {
      switch (ui) {
        case Di:
        case Zi:
        case Xi:
          return 2;
        case Qi:
        case zi:
        case Yi:
        case di:
          return 4;
        case si:
          return 8
      }
      return (ui === Gi || ui === Ii ? 1 : ui === Pi || ui === vi || ui === Si ? 4 : 2) * function(ii) {
        switch (ii) {
          case Oi:
          case ti:
          case Ti:
            return 2;
          case qi:
          case gi:
            return 3;
          case ri:
          case ki:
            return 4;
          default:
            return 1
        }
      }(ii)
    }

    function Vi(ii) {
      var ui;
      return null !== (ui = ji.get(ii)) && void 0 !== ui ? ui : 4
    }

    function Hi(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Wi = 0;
      for (let mi = 0; mi < Math.max(1, ui); mi++) Wi += Math.max(1, Ui >> mi) * Math.max(1, ei >> mi) * Ri;
      return Wi * Vi(ii)
    }

    function Ei(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ii instanceof ArrayBuffer) return ii.byteLength;
      if (!ArrayBuffer.isView(ii)) return 0;
      const ei = "BYTES_PER_ELEMENT" in ii ? ii.BYTES_PER_ELEMENT : 1,
        Ri = ii.byteLength / ei,
        Wi = Ui > 0 ? Ui : Ri - ui;
      return Math.max(0, Wi) * ei
    }

    function fi(ii) {
      return "number" === typeof ii ? ii : 0
    }

    function Ni(ii, ui, Ui, ei, Ri) {
      var Wi, mi, li;
      const Gi = function(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li, Gi;
          if ("object" !== typeof ii || null === ii || ArrayBuffer.isView(ii)) return null;
          const Ii = null !== (ui = null === (Ui = ii.constructor) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : "image",
            vi = ii,
            Si = null !== (ei = null !== (Ri = null !== (Wi = vi.naturalWidth) && void 0 !== Wi ? Wi : vi.videoWidth) && void 0 !== Ri ? Ri : vi.displayWidth) && void 0 !== ei ? ei : vi.width,
            Pi = null !== (mi = null !== (li = null !== (Gi = vi.naturalHeight) && void 0 !== Gi ? Gi : vi.videoHeight) && void 0 !== li ? li : vi.displayHeight) && void 0 !== mi ? mi : vi.height;
          return "number" !== typeof Si || "number" !== typeof Pi ? null : {
            kind: Ii,
            width: Si,
            height: Pi
          }
        }(ii),
        Ii = "number" === typeof ei ? ei : null !== (Wi = null === Gi || void 0 === Gi ? void 0 : Gi.width) && void 0 !== Wi ? Wi : 0,
        vi = "number" === typeof Ri ? Ri : null !== (mi = null === Gi || void 0 === Gi ? void 0 : Gi.height) && void 0 !== mi ? mi : 0;
      return {
        bytes: Ii * vi * ni(fi(ui), fi(Ui)),
        alloc: 0,
        w: Ii,
        h: vi,
        kind: null !== (li = null === Gi || void 0 === Gi ? void 0 : Gi.kind) && void 0 !== li ? li : "image"
      }
    }

    function yi(ii, ui, Ui, ei, Ri, Wi) {
      const mi = fi(ui),
        li = fi(Ui),
        Gi = mi * li * Math.max(1, fi(ei)) * ni(fi(Ri), fi(Wi));
      return null === ii || void 0 === ii ? {
        bytes: 0,
        alloc: Gi,
        w: mi,
        h: li,
        kind: ""
      } : "number" === typeof ii ? {
        bytes: Gi,
        alloc: 0,
        w: mi,
        h: li,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ii) ? {
        bytes: Gi,
        alloc: 0,
        w: mi,
        h: li,
        kind: ""
      } : Ni(ii, Ri, Wi, mi, li)
    }

    function Ki(ii, ui, Ui) {
      return {
        bytes: "number" === typeof ii ? ii : Ei(ii),
        alloc: 0,
        w: fi(ui),
        h: fi(Ui),
        kind: "compressed"
      }
    }

    function ci(ii, ui, Ui, ei) {
      return {
        bytes: Ei(ii, fi(Ui), fi(ei)),
        alloc: ui,
        w: null,
        h: null,
        kind: ""
      }
    }
    class oi {
      constructor(ii, ui) {
        this.cols = ii, this.max = ui, this.rows = [], this.dropped = 0
      }
      push(ii) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ii), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Fi(ii, ui) {
      return ii.indexOf(ui)
    }

    function xi(ii) {
      return Math.round(10 * ii) / 10
    }
    const ai = 5e3,
      Ai = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      Mi = ["at", "key", "pipe"],
      bi = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ji = Fi(bi, "read"),
      wi = Fi(bi, "statusMs"),
      Bi = Fi(bi, "drawnBefore"),
      Li = Fi(bi, "firstDrawAt");
    class Ci {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ii, this.frame = {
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
        }, this.ups = new oi(Ai, ai), this.pipes = new oi(Mi, ai), this.links = new oi(bi, ai), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ii) {
        return null === this.main || ii === this.main
      }
      takeFrame() {
        const ii = this.frame;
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
        }, ii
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
      install(ii) {
        const ui = (ui, Ui) => {
          iu(ii, ui, ((ii, ui, ei) => (this.counted(ii) && Ui(ii, ui), (0, li.f)(ei, ii, ui))))
        };
        iu(ii, "fenceSync", ((ii, ui, Ui) => (this.main = ii, (0, li.f)(Ui, ii, ui))));
        for (const Ui of ["createTexture", "createBuffer"]) iu(ii, Ui, ((ii, ui, Ui) => {
          var ei;
          const Ri = (0, li.f)(Ui, ii, ui),
            Wi = null === (ei = window.bloxdRenderDebug) || void 0 === ei ? void 0 : ei.stallLabel;
          return null !== Ri && "object" === typeof Ri && Wi && (this.labels.set(Ri, Wi), this.labelled++), Ri
        }));
        ui("activeTexture", ((ii, ui) => {
          let [Ui] = ui;
          this.unit = Ui - mi.l.TEXTURE0
        })), ui("bindTexture", ((ii, ui) => {
          let [Ui, ei] = ui;
          this.frame.binds++, this.textures.set(65536 * this.unit + Ui, ei)
        }));
        for (const Ui of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) ui(Ui, ((ii, ui) => {
          this.frame.binds++;
          const ei = "bindBuffer" === Ui ? ui[1] : ui[2];
          ui[0] === mi.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = ei : this.elements.set(this.vao, ei) : this.buffers.set(ui[0], ei)
        }));
        ui("bindVertexArray", ((ii, ui) => {
          let [Ui] = ui;
          this.frame.binds++, this.vao = null !== Ui && void 0 !== Ui ? Ui : null
        })), ui("bindSampler", (() => {
          this.frame.binds++
        })), ui("useProgram", ((ii, ui) => {
          let [Ui] = ui;
          this.frame.binds++, this.program = null !== Ui && void 0 !== Ui ? Ui : null
        })), ui("bindFramebuffer", ((ii, ui) => {
          let [Ui, ei] = ui;
          if (this.frame.binds++, Ui !== mi.l.FRAMEBUFFER && Ui !== mi.l.DRAW_FRAMEBUFFER) return;
          const Ri = null !== ei && void 0 !== ei ? ei : null;
          var Wi;
          Ri !== this.drawTarget && (null === (Wi = this.onTargetSwitch) || void 0 === Wi || Wi.call(this, ii));
          this.drawTarget = Ri
        }));
        for (const Ui of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) ui(Ui, (() => {
          this.draw()
        }));
        for (const Ui of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) ui(Ui, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        ui("flush", (() => {
          this.frame.flushes++
        }));
        for (const Ui of ["readPixels", "getBufferSubData"]) ui(Ui, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(ui), this.installUploads(ii), this.installLinks(ii, ui), iu(ii, "getExtension", ((ii, ui, Ui) => {
          const ei = (0, li.f)(Ui, ii, ui);
          return "WEBGL_multi_draw" === ui[0] && null !== ei && "object" === typeof ei && this.wrapMultiDraw(ii, ei), ei
        }))
      }
      draw() {
        var ii, ui;
        this.frame.draws++, this.pass.draws++;
        const Ui = this.program;
        if (null === Ui || this.drawn.has(Ui)) return;
        this.drawn.add(Ui), this.frame.newPipes++, this.pass.newPipes++;
        const ei = xi(this.now()),
          Ri = this.programs.get(Ui);
        null !== Ri && void 0 !== Ri && Ri.link && null === Ri.link[Li] && (Ri.link[Li] = ei), this.pipes.push([ei, null !== (ii = null === Ri || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ii ? ii : "?", null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.id) && void 0 !== ui ? ui : 0])
      }
      wrapMultiDraw(ii, ui) {
        var Ui = this;
        const ei = ui;
        if (!ei.bloxdStall) {
          ei.bloxdStall = !0;
          for (const Ri of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Wi = ei[Ri];
            "function" === typeof Wi && (ei[Ri] = function() {
              Ui.counted(ii) && Ui.draw();
              for (var ei = arguments.length, Ri = new Array(ei), mi = 0; mi < ei; mi++) Ri[mi] = arguments[mi];
              return (0, li.f)(Wi, ui, Ri)
            })
          }
        }
      }
      installAllocations(ii) {
        ii("texStorage2D", ((ii, ui) => {
          const [, Ui, ei, Ri, Wi] = ui;
          this.frame.allocBytes += Hi(ei, Ui, Ri, Wi)
        })), ii("texStorage3D", ((ii, ui) => {
          const [, Ui, ei, Ri, Wi, mi] = ui;
          this.frame.allocBytes += Hi(ei, Ui, Ri, Wi, mi)
        })), ii("renderbufferStorage", ((ii, ui) => {
          const [, Ui, ei, Ri] = ui;
          this.frame.allocBytes += ei * Ri * Vi(Ui)
        })), ii("renderbufferStorageMultisample", ((ii, ui) => {
          const [, Ui, ei, Ri, Wi] = ui;
          this.frame.allocBytes += Math.max(1, Ui) * Ri * Wi * Vi(ei)
        }))
      }
      installUploads(ii) {
        const ui = (ui, Ui) => {
          iu(ii, ui, ((ii, ei, Ri) => {
            if (!this.counted(ii)) return (0, li.f)(Ri, ii, ei);
            const Wi = this.now(),
              mi = (0, li.f)(Ri, ii, ei);
            return this.uploaded(ui, ei, Ui(ei), Wi, this.now() - Wi), mi
          }))
        };
        ui("texImage2D", (ii => 6 === ii.length ? Ni(ii[5], ii[3], ii[4]) : yi(ii[8], ii[3], ii[4], 1, ii[6], ii[7]))), ui("texSubImage2D", (ii => 7 === ii.length ? Ni(ii[6], ii[4], ii[5]) : yi(ii[8], ii[4], ii[5], 1, ii[6], ii[7]))), ui("texImage3D", (ii => yi(ii[9], ii[3], ii[4], ii[5], ii[7], ii[8]))), ui("texSubImage3D", (ii => yi(ii[10], ii[5], ii[6], ii[7], ii[8], ii[9]))), ui("compressedTexImage2D", (ii => Ki(ii[6], ii[3], ii[4]))), ui("compressedTexSubImage2D", (ii => Ki(ii[7], ii[4], ii[5]))), ui("bufferData", (ii => "number" === typeof ii[1] ? ci(0, ii[1]) : ci(ii[1], 0, ii[3], ii[4]))), ui("bufferSubData", (ii => ci(ii[2], 0, ii[3], ii[4])))
      }
      uploaded(ii, ui, Ui, ei, Ri) {
        if (this.frame.allocBytes += Ui.alloc, 0 !== Ui.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Ui.bytes, this.pass.upBytes += Ui.bytes, Ui.bytes >= 65536 || Ri >= 10) {
            const Wi = this.tagOf(ii, ui[0]);
            this.ups.push([xi(ei), Wi, Ui.kind ? `${ii}:${Ui.kind}` : ii, Ui.w, Ui.h, Ui.bytes, xi(Ri)])
          }
          var Wi;
          if (Ui.bytes >= 1048576) null === (Wi = this.onBigUpload) || void 0 === Wi || Wi.call(this)
        }
      }
      tagOf(ii, ui) {
        let Ui;
        if (ii.startsWith("buffer")) Ui = ui !== mi.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ui) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ii = ui > mi.l.TEXTURE_CUBE_MAP && ui <= mi.l.TEXTURE_CUBE_MAP + 7 ? mi.l.TEXTURE_CUBE_MAP : ui;
          Ui = this.textures.get(65536 * this.unit + ii)
        }
        return Ui && this.labels.get(Ui) || "?"
      }
      installLinks(ii, ui) {
        ui("shaderSource", ((ii, ui) => {
          let [Ui, ei] = ui;
          "string" === typeof ei && this.sources.set(Ui, ei)
        })), ui("attachShader", ((ii, ui) => {
          var Ui;
          let [ei, Ri] = ui;
          const Wi = null !== (Ui = this.attached.get(ei)) && void 0 !== Ui ? Ui : [];
          Wi.push(Ri), this.attached.set(ei, Wi)
        })), ui("linkProgram", ((ii, ui) => {
          var Ui;
          let [ei] = ui;
          const Ri = null !== (Ui = this.programs.get(ei)) && void 0 !== Ui ? Ui : {
            id: this.nextProgram++,
            name: this.nameOf(ei),
            link: null
          };
          this.programs.set(ei, Ri), Ri.link && null === Ri.link[Ji] && this.linksPending--, Ri.link = [Ri.id, Ri.name, xi(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Ri.link)
        })), iu(ii, "getProgramParameter", ((ii, ui, Ui) => {
          var ei;
          const Ri = ui[1] === mi.l.LINK_STATUS && this.counted(ii) ? this.programs.get(ui[0]) : void 0;
          if (null !== (null === Ri || void 0 === Ri || null === (ei = Ri.link) || void 0 === ei ? void 0 : ei[Ji])) return (0, li.f)(Ui, ii, ui);
          const Wi = this.now(),
            Gi = (0, li.f)(Ui, ii, ui),
            Ii = this.now(),
            vi = Ri.link;
          return vi[Ji] = xi(Ii), vi[wi] = xi(Ii - Wi), vi[Bi] = null === vi[Li] ? 0 : 1, this.linksPending--, Gi
        }))
      }
      nameOf(ii) {
        for (const Ri of null !== (ui = this.attached.get(ii)) && void 0 !== ui ? ui : []) {
          var ui, Ui, ei;
          const ii = null === (Ui = mi.B.exec(null !== (ei = this.sources.get(Ri)) && void 0 !== ei ? ei : "")) || void 0 === Ui ? void 0 : Ui[1];
          if (ii) return ii
        }
        return "?"
      }
    }

    function iu(ii, ui, Ui) {
      (0, li.i)(ii, ui, (ii => function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        return Ui(this, ei, ii)
      }))
    }
    const uu = 37143;
    class Uu {
      constructor(ii) {
        this.fenceSync = ii, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ii, ui, Ui) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const ei = this.fenceSync(ii);
        return null === ei ? (this.skipped++, !1) : (this.pending.push({
          gl: ii,
          sync: ei,
          row: ui,
          doneCol: Ui
        }), !0)
      }
      poll(ii, ui) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Ui = null === ui || ii - ui > 8;
        let ei = 0;
        for (const Ri of this.pending) {
          if (Ri.gl.isContextLost()) {
            ei++;
            continue
          }
          const ui = Ri.gl.getSyncParameter(Ri.sync, 37140);
          if (37144 === ui) break;
          37145 === ui ? (Ri.row[Ri.doneCol] = xi(ii), Ri.row[Ri.doneCol + 1] = Ui ? 1 : 0, Ui && this.lateDone++, Ri.gl.deleteSync(Ri.sync), ei++) : (Ri.row[Ri.doneCol + 1] = -1, ei++)
        }
        this.pending.splice(0, ei)
      }
      dropAll() {
        for (const ii of this.pending) ii.gl.isContextLost() || ii.gl.deleteSync(ii.sync);
        this.pending.length = 0
      }
    }

    function eu(ii) {
      return ui => {
        Reflect.apply(ii, ui, [])
      }
    }
    const Ru = ["due", "ran", "n"];
    class Wu {
      constructor(ii, ui) {
        this.clock = ii, this.EY = ui, this.rows = new oi(Ru, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.xS = () => {
          const ii = this.clock.now();
          this.keep(this.due, ii);
          const ui = this.lastRan;
          this.lastRan = ii, this.EY(ii, ui), ii >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ii) {
        this.stopAtMs = ii, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ii) {
        this.stopAtMs = ii
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.xS, 4)
      }
      keep(ii, ui) {
        const Ui = ui - ii <= 2;
        if (Ui && null !== this.run) return this.run[1] = xi(ui), void this.run[2]++;
        const ei = [xi(ii), xi(ui), 1];
        this.run = this.rows.push(ei) && Ui ? ei : null
      }
    }
    var mu = Ui(1686);
    const lu = 40,
      Gu = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Iu = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class vu extends oi {
      constructor() {
        super(Gu, 6e3), this.scriptCols = Iu, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Su(ii) {
      const ui = String(null !== ii && void 0 !== ii ? ii : ""),
        Ui = ui.search(/[?#]/);
      return (Ui < 0 ? ui : ui.slice(0, Ui)).slice(0, 300)
    }

    function Pu(ii) {
      const ui = String(null !== ii && void 0 !== ii ? ii : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(ui) ? Su(ui) : ui).slice(0, 200)
    }

    function Du(ii) {
      return "number" === typeof ii ? xi(ii) : null
    }

    function Zu() {
      const ii = new vu;
      return ii.supported = null !== (0, mu.d)("long-animation-frame", (ui => {
        ii.push(function(ii) {
          const ui = Array.from(ii.scripts);
          return [Du(ii.startTime), Du(ii.duration), Du(ii.blockingDuration), Du(ii.renderStart), Du(ii.styleAndLayoutStart), Math.max(0, ui.length - lu), ui.slice(0, lu).map((ii => {
            var ui, Ui, ei, Ri;
            return [String(null !== (ui = ii.name) && void 0 !== ui ? ui : "").slice(0, 80), Pu(ii.invoker), String(null !== (Ui = ii.invokerType) && void 0 !== Ui ? Ui : ""), Su(ii.sourceURL), String(null !== (ei = ii.sourceFunctionName) && void 0 !== ei ? ei : "").slice(0, 120), null !== (Ri = ii.sourceCharPosition) && void 0 !== Ri ? Ri : null, Du(ii.startTime), Du(ii.executionStart), Du(ii.duration), Du(ii.forcedStyleAndLayoutDuration), Du(ii.pauseDuration)]
          }))]
        }(ui))
      })), ii
    }
    const Xu = 12e4,
      Qu = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      zu = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Yu = Fi(Qu, "sub"),
      du = Fi(Qu, "done"),
      su = Fi(zu, "f"),
      Ou = Fi(zu, "done");
    class tu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.gl = ii, this.clock = Ui, this.options = Ri, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.xS = (ii, ui) => {
          this.fences.poll(ii, ui), null !== this.until && ii >= this.until && this.endCapture()
        }, this.targetSwitch = ii => {
          if (null === this.until || ii !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const ui = this.gl.pass;
          if (ui.draws + ui.clears + ui.upBytes === 0 || ii.isContextLost()) return;
          const Ui = [null, this.segsThisFrame.length, xi(this.clock.now()), null, null, ui.draws, ui.newPipes, ui.upBytes];
          this.fences.put(ii, Ui, Ou) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Ui), this.record.segs.push(Ui))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Uu(ui), this.heartbeat = new Wu(Ui, this.xS), ii.onTargetSwitch = this.targetSwitch, ii.onBigUpload = this.bigUpload;
        const Wi = this.fences;
        this.record = {
          version: 1,
          segFences: Ri.segFences,
          get labelled() {
            return ii.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new oi(Qu, 12e3),
          segs: new oi(zu, 4e4),
          ups: ii.ups,
          pipes: ii.pipes,
          links: ii.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Wi.polls
            },
            get lateN() {
              return Wi.lateDone
            },
            get skipped() {
              return Wi.skipped
            }
          },
          loaf: ei
        }
      }
      joined() {
        const ii = this.clock.now();
        this.record.joined.push(xi(ii)), this.setUntil(ii + Xu), this.heartbeat.start(ii + Xu)
      }
      view() {
        const ii = this.clock.now();
        this.record.view = xi(ii), this.framesSinceView = 0, null !== this.until && (this.setUntil(ii + 25e3), this.heartbeat.stopAt(ii + 25e3))
      }
      frame(ii, ui) {
        const Ui = this.gl.takeFrame(),
          Ri = this.gl.main,
          Wi = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const mi = ii.headerWord(ei._.FrameIndex);
        for (const ei of Wi) ei[su] = mi;
        if (null === this.until) return void this.gl.resetPass();
        const li = ii.headerWord(ei._.Pacing) & ei.tb.AheadMask,
          Gi = [mi, xi(ui), null, null, null, Ui.draws, Ui.binds, Ui.newPipes, Ui.upCalls];
        Gi.push(Ui.upBytes, Ui.allocBytes, Ui.readbacks, this.gl.linksPending, li);
        if ((Ui.draws + Ui.clears + Ui.upCalls + Ui.binds > 0 || this.uploadOwed) && null !== Ri && !Ri.isContextLost()) {
          const ii = xi(this.clock.now());
          this.fences.put(Ri, Gi, du) && (Gi[Yu] = ii, this.lastFenced = Gi, Ui.flushes > 0 && this.options.flush(Ri))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Gi)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ii) {
        this.until = ii, this.record.until = xi(ii)
      }
      watched() {
        if (null === this.watchedNow) {
          const ii = null !== this.framesSinceView && this.framesSinceView < 300,
            ui = this.lastFenced,
            Ui = null === ui || void 0 === ui ? void 0 : ui[Yu],
            ei = null !== ui && null === ui[du] && "number" === typeof Ui && this.clock.now() - Ui >= 100;
          this.watchedNow = ii || ei
        }
        return this.watchedNow
      }
    }
    let Tu = null;

    function qu() {
      if (null !== Tu) return Tu;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Wi.g)().stallLabels = "1";
      const ii = WebGL2RenderingContext.prototype,
        ui = (Ui = ii.fenceSync, ii => Reflect.apply(Ui, ii, [uu, 0]));
      var Ui;
      const ei = {
          flush: eu(ii.flush),
          segFences: "0" !== (0, Ri.p)("stallSegs")
        },
        mi = new Ci;
      mi.install(ii);
      const li = {
        now: () => performance.now(),
        setTimeout: (ii, ui) => window.setTimeout(ii, ui),
        clearTimeout: ii => {
          window.clearTimeout(ii)
        }
      };
      return Tu = new tu(mi, ui, li, Zu(), ei), window.bloxdStall = Tu.record, Tu
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);