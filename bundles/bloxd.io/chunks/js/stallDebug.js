export const id = 76;
export const ids = [76];
export const modules = {
  7794: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Ut,
      E: () => Wt,
      G: () => gt,
      H: () => Mt,
      I: () => Xt,
      K: () => Qt,
      N: () => Ot,
      O: () => Kt,
      Q: () => Nt,
      T: () => ft,
      U: () => Zt,
      d: () => Yt,
      h: () => Dt,
      i: () => dt,
      j: () => kt,
      k: () => it,
      o: () => Lt,
      r: () => xt,
      v: () => nt,
      y: () => St
    });
    const kt = {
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
      St = "_vs2fs_location0";

    function Nt(tt) {
      return tt.replace(`\nvec3 ${St} = vec3(0);\n`, `\nout vec3 ${St};\n`)
    }
    const gt = 0,
      Lt = 4,
      Yt = 6,
      Dt = [0, 1, 2, 0, 2, 3],
      dt = 2048,
      xt = 4,
      nt = 256,
      Ut = 64,
      Mt = 268435456,
      it = 65536,
      Wt = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ft(tt) {
      return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
    }
    const Kt = [],
      Zt = new WeakMap,
      Xt = new WeakMap,
      Qt = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let wt = 1;
    const ht = new WeakMap;

    function Ot(tt) {
      if (null === tt) return 0;
      let rt = ht.get(tt);
      return void 0 === rt && (rt = wt++, ht.set(tt, rt)), rt
    }
  },
  7803: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      c: () => Nt,
      e: () => gt,
      f: () => Lt
    });
    var kt = Bt(7806);
    const St = 20,
      Nt = 24,
      gt = Reflect.apply;

    function Lt(tt, rt, Bt) {
      if (!tt) return;
      const St = tt[rt];
      if ("function" === typeof St) {
        const Nt = Bt(St);
        tt[rt] = Nt, (0, kt.k)(Nt, St)
      }
    }
  },
  55401: (tt, rt, Bt) => {
    Bt.d(rt, {
      startStallDebug: () => hr
    });
    var kt = Bt(8095),
      St = Bt(1652),
      Nt = Bt(7088),
      gt = Bt(7794),
      Lt = Bt(7803);
    const Yt = 5121,
      Dt = 5120,
      dt = 5125,
      xt = 5124,
      nt = 5126,
      Ut = 32819,
      Mt = 32820,
      it = 33635,
      Wt = 33640,
      ft = 35899,
      Kt = 35902,
      Zt = 34042,
      Xt = 36269,
      Qt = 33319,
      wt = 33320,
      ht = 6410,
      Ot = 6407,
      jt = 36248,
      Pt = 6408,
      ct = 36249,
      bt = new Map([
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

    function mt(tt, rt) {
      switch (rt) {
        case Ut:
        case Mt:
        case it:
          return 2;
        case Wt:
        case ft:
        case Kt:
        case Zt:
          return 4;
        case Xt:
          return 8
      }
      return (rt === Yt || rt === Dt ? 1 : rt === nt || rt === dt || rt === xt ? 4 : 2) * function(tt) {
        switch (tt) {
          case Qt:
          case wt:
          case ht:
            return 2;
          case Ot:
          case jt:
            return 3;
          case Pt:
          case ct:
            return 4;
          default:
            return 1
        }
      }(tt)
    }

    function yt(tt) {
      var rt;
      return null !== (rt = bt.get(tt)) && void 0 !== rt ? rt : 4
    }

    function Ft(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Nt = 0;
      for (let gt = 0; gt < Math.max(1, rt); gt++) Nt += Math.max(1, Bt >> gt) * Math.max(1, kt >> gt) * St;
      return Nt * yt(tt)
    }

    function pt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (tt instanceof ArrayBuffer) return tt.byteLength;
      if (!ArrayBuffer.isView(tt)) return 0;
      const kt = "BYTES_PER_ELEMENT" in tt ? tt.BYTES_PER_ELEMENT : 1,
        St = tt.byteLength / kt,
        Nt = Bt > 0 ? Bt : St - rt;
      return Math.max(0, Nt) * kt
    }

    function st(tt) {
      return "number" === typeof tt ? tt : 0
    }

    function Ct(tt, rt, Bt, kt, St) {
      var Nt, gt, Lt;
      const Yt = function(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt, Yt;
          if ("object" !== typeof tt || null === tt || ArrayBuffer.isView(tt)) return null;
          const Dt = null !== (rt = null === (Bt = tt.constructor) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : "image",
            dt = tt,
            xt = null !== (kt = null !== (St = null !== (Nt = dt.naturalWidth) && void 0 !== Nt ? Nt : dt.videoWidth) && void 0 !== St ? St : dt.displayWidth) && void 0 !== kt ? kt : dt.width,
            nt = null !== (gt = null !== (Lt = null !== (Yt = dt.naturalHeight) && void 0 !== Yt ? Yt : dt.videoHeight) && void 0 !== Lt ? Lt : dt.displayHeight) && void 0 !== gt ? gt : dt.height;
          return "number" !== typeof xt || "number" !== typeof nt ? null : {
            kind: Dt,
            width: xt,
            height: nt
          }
        }(tt),
        Dt = "number" === typeof kt ? kt : null !== (Nt = null === Yt || void 0 === Yt ? void 0 : Yt.width) && void 0 !== Nt ? Nt : 0,
        dt = "number" === typeof St ? St : null !== (gt = null === Yt || void 0 === Yt ? void 0 : Yt.height) && void 0 !== gt ? gt : 0;
      return {
        bytes: Dt * dt * mt(st(rt), st(Bt)),
        alloc: 0,
        w: Dt,
        h: dt,
        kind: null !== (Lt = null === Yt || void 0 === Yt ? void 0 : Yt.kind) && void 0 !== Lt ? Lt : "image"
      }
    }

    function Vt(tt, rt, Bt, kt, St, Nt) {
      const gt = st(rt),
        Lt = st(Bt),
        Yt = gt * Lt * Math.max(1, st(kt)) * mt(st(St), st(Nt));
      return null === tt || void 0 === tt ? {
        bytes: 0,
        alloc: Yt,
        w: gt,
        h: Lt,
        kind: ""
      } : "number" === typeof tt ? {
        bytes: Yt,
        alloc: 0,
        w: gt,
        h: Lt,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(tt) ? {
        bytes: Yt,
        alloc: 0,
        w: gt,
        h: Lt,
        kind: ""
      } : Ct(tt, St, Nt, gt, Lt)
    }

    function Tt(tt, rt, Bt) {
      return {
        bytes: "number" === typeof tt ? tt : pt(tt),
        alloc: 0,
        w: st(rt),
        h: st(Bt),
        kind: "compressed"
      }
    }

    function ut(tt, rt, Bt, kt) {
      return {
        bytes: pt(tt, st(Bt), st(kt)),
        alloc: rt,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Jt {
      constructor(tt, rt) {
        this.cols = tt, this.max = rt, this.rows = [], this.dropped = 0
      }
      push(tt) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(tt), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function At(tt, rt) {
      return tt.indexOf(rt)
    }

    function qt(tt) {
      return Math.round(10 * tt) / 10
    }
    const zt = 5e3,
      lt = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      ot = ["at", "key", "pipe"],
      et = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ht = At(et, "read"),
      vt = At(et, "statusMs"),
      It = At(et, "drawnBefore"),
      Gt = At(et, "firstDrawAt");
    class Rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = tt, this.frame = {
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
        }, this.ups = new Jt(lt, zt), this.pipes = new Jt(ot, zt), this.links = new Jt(et, zt), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(tt) {
        return null === this.main || tt === this.main
      }
      takeFrame() {
        const tt = this.frame;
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
        }, tt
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
      install(tt) {
        const rt = (rt, Bt) => {
          Et(tt, rt, ((tt, rt, kt) => (this.counted(tt) && Bt(tt, rt), (0, Lt.e)(kt, tt, rt))))
        };
        Et(tt, "fenceSync", ((tt, rt, Bt) => (this.main = tt, (0, Lt.e)(Bt, tt, rt))));
        for (const Bt of ["createTexture", "createBuffer"]) Et(tt, Bt, ((tt, rt, Bt) => {
          var kt;
          const St = (0, Lt.e)(Bt, tt, rt),
            Nt = null === (kt = window.bloxdRenderDebug) || void 0 === kt ? void 0 : kt.stallLabel;
          return null !== St && "object" === typeof St && Nt && (this.labels.set(St, Nt), this.labelled++), St
        }));
        rt("activeTexture", ((tt, rt) => {
          let [Bt] = rt;
          this.unit = Bt - gt.j.TEXTURE0
        })), rt("bindTexture", ((tt, rt) => {
          let [Bt, kt] = rt;
          this.frame.binds++, this.textures.set(65536 * this.unit + Bt, kt)
        }));
        for (const Bt of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) rt(Bt, ((tt, rt) => {
          this.frame.binds++;
          const kt = "bindBuffer" === Bt ? rt[1] : rt[2];
          rt[0] === gt.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = kt : this.elements.set(this.vao, kt) : this.buffers.set(rt[0], kt)
        }));
        rt("bindVertexArray", ((tt, rt) => {
          let [Bt] = rt;
          this.frame.binds++, this.vao = null !== Bt && void 0 !== Bt ? Bt : null
        })), rt("bindSampler", (() => {
          this.frame.binds++
        })), rt("useProgram", ((tt, rt) => {
          let [Bt] = rt;
          this.frame.binds++, this.program = null !== Bt && void 0 !== Bt ? Bt : null
        })), rt("bindFramebuffer", ((tt, rt) => {
          let [Bt, kt] = rt;
          if (this.frame.binds++, Bt !== gt.j.FRAMEBUFFER && Bt !== gt.j.DRAW_FRAMEBUFFER) return;
          const St = null !== kt && void 0 !== kt ? kt : null;
          var Nt;
          St !== this.drawTarget && (null === (Nt = this.onTargetSwitch) || void 0 === Nt || Nt.call(this, tt));
          this.drawTarget = St
        }));
        for (const Bt of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) rt(Bt, (() => {
          this.draw()
        }));
        for (const Bt of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) rt(Bt, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        rt("flush", (() => {
          this.frame.flushes++
        }));
        for (const Bt of ["readPixels", "getBufferSubData"]) rt(Bt, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(rt), this.installUploads(tt), this.installLinks(tt, rt), Et(tt, "getExtension", ((tt, rt, Bt) => {
          const kt = (0, Lt.e)(Bt, tt, rt);
          return "WEBGL_multi_draw" === rt[0] && null !== kt && "object" === typeof kt && this.wrapMultiDraw(tt, kt), kt
        }))
      }
      draw() {
        var tt, rt;
        this.frame.draws++, this.pass.draws++;
        const Bt = this.program;
        if (null === Bt || this.drawn.has(Bt)) return;
        this.drawn.add(Bt), this.frame.newPipes++, this.pass.newPipes++;
        const kt = qt(this.now()),
          St = this.programs.get(Bt);
        null !== St && void 0 !== St && St.link && null === St.link[Gt] && (St.link[Gt] = kt), this.pipes.push([kt, null !== (tt = null === St || void 0 === St ? void 0 : St.name) && void 0 !== tt ? tt : "?", null !== (rt = null === St || void 0 === St ? void 0 : St.id) && void 0 !== rt ? rt : 0])
      }
      wrapMultiDraw(tt, rt) {
        var Bt = this;
        const kt = rt;
        if (!kt.bloxdStall) {
          kt.bloxdStall = !0;
          for (const St of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Nt = kt[St];
            "function" === typeof Nt && (kt[St] = function() {
              Bt.counted(tt) && Bt.draw();
              for (var kt = arguments.length, St = new Array(kt), gt = 0; gt < kt; gt++) St[gt] = arguments[gt];
              return (0, Lt.e)(Nt, rt, St)
            })
          }
        }
      }
      installAllocations(tt) {
        tt("texStorage2D", ((tt, rt) => {
          const [, Bt, kt, St, Nt] = rt;
          this.frame.allocBytes += Ft(kt, Bt, St, Nt)
        })), tt("texStorage3D", ((tt, rt) => {
          const [, Bt, kt, St, Nt, gt] = rt;
          this.frame.allocBytes += Ft(kt, Bt, St, Nt, gt)
        })), tt("renderbufferStorage", ((tt, rt) => {
          const [, Bt, kt, St] = rt;
          this.frame.allocBytes += kt * St * yt(Bt)
        })), tt("renderbufferStorageMultisample", ((tt, rt) => {
          const [, Bt, kt, St, Nt] = rt;
          this.frame.allocBytes += Math.max(1, Bt) * St * Nt * yt(kt)
        }))
      }
      installUploads(tt) {
        const rt = (rt, Bt) => {
          Et(tt, rt, ((tt, kt, St) => {
            if (!this.counted(tt)) return (0, Lt.e)(St, tt, kt);
            const Nt = this.now(),
              gt = (0, Lt.e)(St, tt, kt);
            return this.uploaded(rt, kt, Bt(kt), Nt, this.now() - Nt), gt
          }))
        };
        rt("texImage2D", (tt => 6 === tt.length ? Ct(tt[5], tt[3], tt[4]) : Vt(tt[8], tt[3], tt[4], 1, tt[6], tt[7]))), rt("texSubImage2D", (tt => 7 === tt.length ? Ct(tt[6], tt[4], tt[5]) : Vt(tt[8], tt[4], tt[5], 1, tt[6], tt[7]))), rt("texImage3D", (tt => Vt(tt[9], tt[3], tt[4], tt[5], tt[7], tt[8]))), rt("texSubImage3D", (tt => Vt(tt[10], tt[5], tt[6], tt[7], tt[8], tt[9]))), rt("compressedTexImage2D", (tt => Tt(tt[6], tt[3], tt[4]))), rt("compressedTexSubImage2D", (tt => Tt(tt[7], tt[4], tt[5]))), rt("bufferData", (tt => "number" === typeof tt[1] ? ut(0, tt[1]) : ut(tt[1], 0, tt[3], tt[4]))), rt("bufferSubData", (tt => ut(tt[2], 0, tt[3], tt[4])))
      }
      uploaded(tt, rt, Bt, kt, St) {
        if (this.frame.allocBytes += Bt.alloc, 0 !== Bt.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Bt.bytes, this.pass.upBytes += Bt.bytes, Bt.bytes >= 65536 || St >= 10) {
            const Nt = this.tagOf(tt, rt[0]);
            this.ups.push([qt(kt), Nt, Bt.kind ? `${tt}:${Bt.kind}` : tt, Bt.w, Bt.h, Bt.bytes, qt(St)])
          }
          var Nt;
          if (Bt.bytes >= 1048576) null === (Nt = this.onBigUpload) || void 0 === Nt || Nt.call(this)
        }
      }
      tagOf(tt, rt) {
        let Bt;
        if (tt.startsWith("buffer")) Bt = rt !== gt.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(rt) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const tt = rt > gt.j.TEXTURE_CUBE_MAP && rt <= gt.j.TEXTURE_CUBE_MAP + 7 ? gt.j.TEXTURE_CUBE_MAP : rt;
          Bt = this.textures.get(65536 * this.unit + tt)
        }
        return Bt && this.labels.get(Bt) || "?"
      }
      installLinks(tt, rt) {
        rt("shaderSource", ((tt, rt) => {
          let [Bt, kt] = rt;
          "string" === typeof kt && this.sources.set(Bt, kt)
        })), rt("attachShader", ((tt, rt) => {
          var Bt;
          let [kt, St] = rt;
          const Nt = null !== (Bt = this.attached.get(kt)) && void 0 !== Bt ? Bt : [];
          Nt.push(St), this.attached.set(kt, Nt)
        })), rt("linkProgram", ((tt, rt) => {
          var Bt;
          let [kt] = rt;
          const St = null !== (Bt = this.programs.get(kt)) && void 0 !== Bt ? Bt : {
            id: this.nextProgram++,
            name: this.nameOf(kt),
            link: null
          };
          this.programs.set(kt, St), St.link && null === St.link[Ht] && this.linksPending--, St.link = [St.id, St.name, qt(this.now()), null, null, 0, null], this.linksPending++, this.links.push(St.link)
        })), Et(tt, "getProgramParameter", ((tt, rt, Bt) => {
          var kt;
          const St = rt[1] === gt.j.LINK_STATUS && this.counted(tt) ? this.programs.get(rt[0]) : void 0;
          if (null !== (null === St || void 0 === St || null === (kt = St.link) || void 0 === kt ? void 0 : kt[Ht])) return (0, Lt.e)(Bt, tt, rt);
          const Nt = this.now(),
            Yt = (0, Lt.e)(Bt, tt, rt),
            Dt = this.now(),
            dt = St.link;
          return dt[Ht] = qt(Dt), dt[vt] = qt(Dt - Nt), dt[It] = null === dt[Gt] ? 0 : 1, this.linksPending--, Yt
        }))
      }
      nameOf(tt) {
        for (const St of null !== (rt = this.attached.get(tt)) && void 0 !== rt ? rt : []) {
          var rt, Bt, kt;
          const tt = null === (Bt = gt.E.exec(null !== (kt = this.sources.get(St)) && void 0 !== kt ? kt : "")) || void 0 === Bt ? void 0 : Bt[1];
          if (tt) return tt
        }
        return "?"
      }
    }

    function Et(tt, rt, Bt) {
      (0, Lt.f)(tt, rt, (tt => function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        return Bt(this, kt, tt)
      }))
    }
    const tr = 37143;
    class rr {
      constructor(tt) {
        this.fenceSync = tt, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(tt, rt, Bt) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const kt = this.fenceSync(tt);
        return null === kt ? (this.skipped++, !1) : (this.pending.push({
          gl: tt,
          sync: kt,
          row: rt,
          doneCol: Bt
        }), !0)
      }
      poll(tt, rt) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Bt = null === rt || tt - rt > 8;
        let kt = 0;
        for (const St of this.pending) {
          if (St.gl.isContextLost()) {
            kt++;
            continue
          }
          const rt = St.gl.getSyncParameter(St.sync, 37140);
          if (37144 === rt) break;
          37145 === rt ? (St.row[St.doneCol] = qt(tt), St.row[St.doneCol + 1] = Bt ? 1 : 0, Bt && this.lateDone++, St.gl.deleteSync(St.sync), kt++) : (St.row[St.doneCol + 1] = -1, kt++)
        }
        this.pending.splice(0, kt)
      }
      dropAll() {
        for (const tt of this.pending) tt.gl.isContextLost() || tt.gl.deleteSync(tt.sync);
        this.pending.length = 0
      }
    }

    function Br(tt) {
      return rt => {
        Reflect.apply(tt, rt, [])
      }
    }
    const kr = ["due", "ran", "n"];
    class Sr {
      constructor(tt, rt) {
        this.clock = tt, this.lK = rt, this.rows = new Jt(kr, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kn = () => {
          const tt = this.clock.now();
          this.keep(this.due, tt);
          const rt = this.lastRan;
          this.lastRan = tt, this.lK(tt, rt), tt >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(tt) {
        this.stopAtMs = tt, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(tt) {
        this.stopAtMs = tt
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kn, 4)
      }
      keep(tt, rt) {
        const Bt = rt - tt <= 2;
        if (Bt && null !== this.run) return this.run[1] = qt(rt), void this.run[2]++;
        const kt = [qt(tt), qt(rt), 1];
        this.run = this.rows.push(kt) && Bt ? kt : null
      }
    }
    var Nr = Bt(1679);
    const gr = 40,
      Lr = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Yr = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Dr extends Jt {
      constructor() {
        super(Lr, 6e3), this.scriptCols = Yr, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function dr(tt) {
      const rt = String(null !== tt && void 0 !== tt ? tt : ""),
        Bt = rt.search(/[?#]/);
      return (Bt < 0 ? rt : rt.slice(0, Bt)).slice(0, 300)
    }

    function xr(tt) {
      const rt = String(null !== tt && void 0 !== tt ? tt : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(rt) ? dr(rt) : rt).slice(0, 200)
    }

    function nr(tt) {
      return "number" === typeof tt ? qt(tt) : null
    }

    function Ur() {
      const tt = new Dr;
      return tt.supported = null !== (0, Nr.b)("long-animation-frame", (rt => {
        tt.push(function(tt) {
          const rt = Array.from(tt.scripts);
          return [nr(tt.startTime), nr(tt.duration), nr(tt.blockingDuration), nr(tt.renderStart), nr(tt.styleAndLayoutStart), Math.max(0, rt.length - gr), rt.slice(0, gr).map((tt => {
            var rt, Bt, kt, St;
            return [String(null !== (rt = tt.name) && void 0 !== rt ? rt : "").slice(0, 80), xr(tt.invoker), String(null !== (Bt = tt.invokerType) && void 0 !== Bt ? Bt : ""), dr(tt.sourceURL), String(null !== (kt = tt.sourceFunctionName) && void 0 !== kt ? kt : "").slice(0, 120), null !== (St = tt.sourceCharPosition) && void 0 !== St ? St : null, nr(tt.startTime), nr(tt.executionStart), nr(tt.duration), nr(tt.forcedStyleAndLayoutDuration), nr(tt.pauseDuration)]
          }))]
        }(rt))
      })), tt
    }
    const Mr = 12e4,
      ir = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Wr = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      fr = At(ir, "sub"),
      Kr = At(ir, "done"),
      Zr = At(Wr, "f"),
      Xr = At(Wr, "done");
    class Qr {
      constructor(tt, rt, Bt, kt, St) {
        this.gl = tt, this.clock = Bt, this.options = St, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kn = (tt, rt) => {
          this.fences.poll(tt, rt), null !== this.until && tt >= this.until && this.endCapture()
        }, this.targetSwitch = tt => {
          if (null === this.until || tt !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const rt = this.gl.pass;
          if (rt.draws + rt.clears + rt.upBytes === 0 || tt.isContextLost()) return;
          const Bt = [null, this.segsThisFrame.length, qt(this.clock.now()), null, null, rt.draws, rt.newPipes, rt.upBytes];
          this.fences.put(tt, Bt, Xr) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Bt), this.record.segs.push(Bt))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new rr(rt), this.heartbeat = new Sr(Bt, this.kn), tt.onTargetSwitch = this.targetSwitch, tt.onBigUpload = this.bigUpload;
        const Nt = this.fences;
        this.record = {
          version: 1,
          segFences: St.segFences,
          get labelled() {
            return tt.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Jt(ir, 12e3),
          segs: new Jt(Wr, 4e4),
          ups: tt.ups,
          pipes: tt.pipes,
          links: tt.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Nt.polls
            },
            get lateN() {
              return Nt.lateDone
            },
            get skipped() {
              return Nt.skipped
            }
          },
          loaf: kt
        }
      }
      joined() {
        const tt = this.clock.now();
        this.record.joined.push(qt(tt)), this.setUntil(tt + Mr), this.heartbeat.start(tt + Mr)
      }
      view() {
        const tt = this.clock.now();
        this.record.view = qt(tt), this.framesSinceView = 0, null !== this.until && (this.setUntil(tt + 25e3), this.heartbeat.stopAt(tt + 25e3))
      }
      frame(tt, rt) {
        const Bt = this.gl.takeFrame(),
          St = this.gl.main,
          Nt = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const gt = tt.headerWord(kt.Z.FrameIndex);
        for (const kt of Nt) kt[Zr] = gt;
        if (null === this.until) return void this.gl.resetPass();
        const Lt = tt.headerWord(kt.Z.Pacing) & kt.xb.AheadMask,
          Yt = [gt, qt(rt), null, null, null, Bt.draws, Bt.binds, Bt.newPipes, Bt.upCalls];
        Yt.push(Bt.upBytes, Bt.allocBytes, Bt.readbacks, this.gl.linksPending, Lt);
        if ((Bt.draws + Bt.clears + Bt.upCalls + Bt.binds > 0 || this.uploadOwed) && null !== St && !St.isContextLost()) {
          const tt = qt(this.clock.now());
          this.fences.put(St, Yt, Kr) && (Yt[fr] = tt, this.lastFenced = Yt, Bt.flushes > 0 && this.options.flush(St))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Yt)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(tt) {
        this.until = tt, this.record.until = qt(tt)
      }
      watched() {
        if (null === this.watchedNow) {
          const tt = null !== this.framesSinceView && this.framesSinceView < 300,
            rt = this.lastFenced,
            Bt = null === rt || void 0 === rt ? void 0 : rt[fr],
            kt = null !== rt && null === rt[Kr] && "number" === typeof Bt && this.clock.now() - Bt >= 100;
          this.watchedNow = tt || kt
        }
        return this.watchedNow
      }
    }
    let wr = null;

    function hr() {
      if (null !== wr) return wr;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Nt.f)().stallLabels = "1";
      const tt = WebGL2RenderingContext.prototype,
        rt = (Bt = tt.fenceSync, tt => Reflect.apply(Bt, tt, [tr, 0]));
      var Bt;
      const kt = {
          flush: Br(tt.flush),
          segFences: "0" !== (0, St.m)("stallSegs")
        },
        gt = new Rt;
      gt.install(tt);
      const Lt = {
        now: () => performance.now(),
        setTimeout: (tt, rt) => window.setTimeout(tt, rt),
        clearTimeout: tt => {
          window.clearTimeout(tt)
        }
      };
      return wr = new Qr(gt, rt, Lt, Ur(), kt), window.bloxdStall = wr.record, wr
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);