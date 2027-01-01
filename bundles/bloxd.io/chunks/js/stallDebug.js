export const id = 77;
export const ids = [77];
export const modules = {
  8446: (CC, FC, zC) => {
    zC.d(FC, {
      $: () => UC,
      D: () => MC,
      E: () => tC,
      G: () => gC,
      J: () => NC,
      M: () => SC,
      O: () => PC,
      R: () => aC,
      V: () => fC,
      X: () => cC,
      _: () => JC,
      d: () => kC,
      e: () => GC,
      g: () => vC,
      j: () => IC,
      n: () => iC,
      r: () => yC,
      s: () => pC,
      v: () => nC,
      z: () => wC
    });
    const IC = {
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
      wC = "_vs2fs_location0";

    function cC(CC) {
      return CC.replace(`\nvec3 ${wC} = vec3(0);\n`, `\nout vec3 ${wC};\n`)
    }
    const gC = 0,
      yC = 4,
      kC = 6,
      GC = [0, 1, 2, 0, 2, 3],
      vC = 2048,
      pC = 4,
      nC = 256,
      MC = 64,
      NC = 268435456,
      iC = 65536,
      tC = /^#version [^\n]*\/\/ program (\S+)$/m;

    function JC(CC) {
      return null === CC.name ? `#${CC.id}` : `#${CC.id} ${CC.name}`
    }
    const fC = [],
      UC = new WeakMap,
      SC = new WeakMap,
      PC = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let WC = 1;
    const VC = new WeakMap;

    function aC(CC) {
      if (null === CC) return 0;
      let FC = VC.get(CC);
      return void 0 === FC && (FC = WC++, VC.set(CC, FC)), FC
    }
  },
  8451: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      e: () => cC,
      i: () => gC,
      k: () => yC
    });
    var IC = zC(8458);
    const wC = 20,
      cC = 24,
      gC = Reflect.apply;

    function yC(CC, FC, zC) {
      if (!CC) return;
      const wC = CC[FC];
      if ("function" === typeof wC) {
        const cC = zC(wC);
        CC[FC] = cC, (0, IC.l)(cC, wC)
      }
    }
  },
  56125: (CC, FC, zC) => {
    zC.d(FC, {
      startStallDebug: () => HF
    });
    var IC = zC(8710),
      wC = zC(2370),
      cC = zC(7799),
      gC = zC(8446),
      yC = zC(8451);
    const kC = 5121,
      GC = 5120,
      vC = 5125,
      pC = 5124,
      nC = 5126,
      MC = 32819,
      NC = 32820,
      iC = 33635,
      tC = 33640,
      JC = 35899,
      fC = 35902,
      UC = 34042,
      SC = 36269,
      PC = 33319,
      WC = 33320,
      VC = 6410,
      aC = 6407,
      HC = 36248,
      RC = 6408,
      OC = 36249,
      bC = new Map([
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

    function xC(CC, FC) {
      switch (FC) {
        case MC:
        case NC:
        case iC:
          return 2;
        case tC:
        case JC:
        case fC:
        case UC:
          return 4;
        case SC:
          return 8
      }
      return (FC === kC || FC === GC ? 1 : FC === nC || FC === vC || FC === pC ? 4 : 2) * ZC(CC)
    }

    function ZC(CC) {
      switch (CC) {
        case PC:
        case WC:
        case VC:
          return 2;
        case aC:
        case HC:
          return 3;
        case RC:
        case OC:
          return 4;
        default:
          return 1
      }
    }

    function EC(CC) {
      var FC;
      return null !== (FC = bC.get(CC)) && void 0 !== FC ? FC : 4
    }

    function QC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        cC = 0;
      for (let gC = 0; gC < Math.max(1, FC); gC++) cC += Math.max(1, zC >> gC) * Math.max(1, IC >> gC) * wC;
      return cC * EC(CC)
    }

    function DC(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC;
      if ("object" !== typeof CC || null === CC || ArrayBuffer.isView(CC)) return null;
      const GC = null !== (FC = null === (zC = CC.constructor) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : "image",
        vC = CC,
        pC = null !== (IC = null !== (wC = null !== (cC = vC.naturalWidth) && void 0 !== cC ? cC : vC.videoWidth) && void 0 !== wC ? wC : vC.displayWidth) && void 0 !== IC ? IC : vC.width,
        nC = null !== (gC = null !== (yC = null !== (kC = vC.naturalHeight) && void 0 !== kC ? kC : vC.videoHeight) && void 0 !== yC ? yC : vC.displayHeight) && void 0 !== gC ? gC : vC.height;
      return "number" !== typeof pC || "number" !== typeof nC ? null : {
        kind: GC,
        width: pC,
        height: nC
      }
    }

    function uC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (CC instanceof ArrayBuffer) return CC.byteLength;
      if (!ArrayBuffer.isView(CC)) return 0;
      const IC = "BYTES_PER_ELEMENT" in CC ? CC.BYTES_PER_ELEMENT : 1,
        wC = CC.byteLength / IC,
        cC = zC > 0 ? zC : wC - FC;
      return Math.max(0, cC) * IC
    }

    function qC(CC) {
      return "number" === typeof CC ? CC : 0
    }

    function dC(CC, FC, zC, IC, wC) {
      var cC, gC, yC;
      const kC = DC(CC),
        GC = "number" === typeof IC ? IC : null !== (cC = null === kC || void 0 === kC ? void 0 : kC.width) && void 0 !== cC ? cC : 0,
        vC = "number" === typeof wC ? wC : null !== (gC = null === kC || void 0 === kC ? void 0 : kC.height) && void 0 !== gC ? gC : 0;
      return {
        bytes: GC * vC * xC(qC(FC), qC(zC)),
        alloc: 0,
        w: GC,
        h: vC,
        kind: null !== (yC = null === kC || void 0 === kC ? void 0 : kC.kind) && void 0 !== yC ? yC : "image"
      }
    }

    function hC(CC, FC, zC, IC, wC, cC) {
      const gC = qC(FC),
        yC = qC(zC),
        kC = gC * yC * Math.max(1, qC(IC)) * xC(qC(wC), qC(cC));
      return null === CC || void 0 === CC ? {
        bytes: 0,
        alloc: kC,
        w: gC,
        h: yC,
        kind: ""
      } : "number" === typeof CC ? {
        bytes: kC,
        alloc: 0,
        w: gC,
        h: yC,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(CC) ? {
        bytes: kC,
        alloc: 0,
        w: gC,
        h: yC,
        kind: ""
      } : dC(CC, wC, cC, gC, yC)
    }

    function TC(CC, FC, zC) {
      return {
        bytes: "number" === typeof CC ? CC : uC(CC),
        alloc: 0,
        w: qC(FC),
        h: qC(zC),
        kind: "compressed"
      }
    }

    function BC(CC, FC, zC, IC) {
      return {
        bytes: uC(CC, qC(zC), qC(IC)),
        alloc: FC,
        w: null,
        h: null,
        kind: ""
      }
    }
    class XC {
      constructor(CC, FC) {
        this.cols = CC, this.max = FC, this.rows = [], this.dropped = 0
      }
      push(CC) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(CC), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function mC(CC, FC) {
      return CC.indexOf(FC)
    }

    function LC(CC) {
      return Math.round(10 * CC) / 10
    }
    const lC = 5e3,
      eC = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      sC = ["at", "key", "pipe"],
      jC = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      KC = mC(jC, "read"),
      YC = mC(jC, "statusMs"),
      rC = mC(jC, "drawnBefore"),
      AC = mC(jC, "firstDrawAt");
    class oC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = CC, this.frame = {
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
        }, this.ups = new XC(eC, lC), this.pipes = new XC(sC, lC), this.links = new XC(jC, lC), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(CC) {
        return null === this.main || CC === this.main
      }
      takeFrame() {
        const CC = this.frame;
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
        }, CC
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
      install(CC) {
        const FC = (FC, zC) => {
          CF(CC, FC, ((CC, FC, IC) => (this.counted(CC) && zC(CC, FC), (0, yC.i)(IC, CC, FC))))
        };
        CF(CC, "fenceSync", ((CC, FC, zC) => (this.main = CC, (0, yC.i)(zC, CC, FC))));
        for (const zC of ["createTexture", "createBuffer"]) CF(CC, zC, ((CC, FC, zC) => {
          var IC;
          const wC = (0, yC.i)(zC, CC, FC),
            cC = null === (IC = window.bloxdRenderDebug) || void 0 === IC ? void 0 : IC.stallLabel;
          return null !== wC && "object" === typeof wC && cC && (this.labels.set(wC, cC), this.labelled++), wC
        }));
        FC("activeTexture", ((CC, FC) => {
          let [zC] = FC;
          this.unit = zC - gC.j.TEXTURE0
        })), FC("bindTexture", ((CC, FC) => {
          let [zC, IC] = FC;
          this.frame.binds++, this.textures.set(65536 * this.unit + zC, IC)
        }));
        for (const zC of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) FC(zC, ((CC, FC) => {
          this.frame.binds++;
          const IC = "bindBuffer" === zC ? FC[1] : FC[2];
          FC[0] === gC.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = IC : this.elements.set(this.vao, IC) : this.buffers.set(FC[0], IC)
        }));
        FC("bindVertexArray", ((CC, FC) => {
          let [zC] = FC;
          this.frame.binds++, this.vao = null !== zC && void 0 !== zC ? zC : null
        })), FC("bindSampler", (() => {
          this.frame.binds++
        })), FC("useProgram", ((CC, FC) => {
          let [zC] = FC;
          this.frame.binds++, this.program = null !== zC && void 0 !== zC ? zC : null
        })), FC("bindFramebuffer", ((CC, FC) => {
          let [zC, IC] = FC;
          if (this.frame.binds++, zC !== gC.j.FRAMEBUFFER && zC !== gC.j.DRAW_FRAMEBUFFER) return;
          const wC = null !== IC && void 0 !== IC ? IC : null;
          var cC;
          wC !== this.drawTarget && (null === (cC = this.onTargetSwitch) || void 0 === cC || cC.call(this, CC));
          this.drawTarget = wC
        }));
        for (const zC of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) FC(zC, (() => {
          this.draw()
        }));
        for (const zC of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) FC(zC, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        FC("flush", (() => {
          this.frame.flushes++
        }));
        for (const zC of ["readPixels", "getBufferSubData"]) FC(zC, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(FC), this.installUploads(CC), this.installLinks(CC, FC), CF(CC, "getExtension", ((CC, FC, zC) => {
          const IC = (0, yC.i)(zC, CC, FC);
          return "WEBGL_multi_draw" === FC[0] && null !== IC && "object" === typeof IC && this.wrapMultiDraw(CC, IC), IC
        }))
      }
      draw() {
        var CC, FC;
        this.frame.draws++, this.pass.draws++;
        const zC = this.program;
        if (null === zC || this.drawn.has(zC)) return;
        this.drawn.add(zC), this.frame.newPipes++, this.pass.newPipes++;
        const IC = LC(this.now()),
          wC = this.programs.get(zC);
        null !== wC && void 0 !== wC && wC.link && null === wC.link[AC] && (wC.link[AC] = IC), this.pipes.push([IC, null !== (CC = null === wC || void 0 === wC ? void 0 : wC.name) && void 0 !== CC ? CC : "?", null !== (FC = null === wC || void 0 === wC ? void 0 : wC.id) && void 0 !== FC ? FC : 0])
      }
      wrapMultiDraw(CC, FC) {
        var zC = this;
        const IC = FC;
        if (!IC.bloxdStall) {
          IC.bloxdStall = !0;
          for (const wC of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const cC = IC[wC];
            "function" === typeof cC && (IC[wC] = function() {
              zC.counted(CC) && zC.draw();
              for (var IC = arguments.length, wC = new Array(IC), gC = 0; gC < IC; gC++) wC[gC] = arguments[gC];
              return (0, yC.i)(cC, FC, wC)
            })
          }
        }
      }
      installAllocations(CC) {
        CC("texStorage2D", ((CC, FC) => {
          const [, zC, IC, wC, cC] = FC;
          this.frame.allocBytes += QC(IC, zC, wC, cC)
        })), CC("texStorage3D", ((CC, FC) => {
          const [, zC, IC, wC, cC, gC] = FC;
          this.frame.allocBytes += QC(IC, zC, wC, cC, gC)
        })), CC("renderbufferStorage", ((CC, FC) => {
          const [, zC, IC, wC] = FC;
          this.frame.allocBytes += IC * wC * EC(zC)
        })), CC("renderbufferStorageMultisample", ((CC, FC) => {
          const [, zC, IC, wC, cC] = FC;
          this.frame.allocBytes += Math.max(1, zC) * wC * cC * EC(IC)
        }))
      }
      installUploads(CC) {
        const FC = (FC, zC) => {
          CF(CC, FC, ((CC, IC, wC) => {
            if (!this.counted(CC)) return (0, yC.i)(wC, CC, IC);
            const cC = this.now(),
              gC = (0, yC.i)(wC, CC, IC);
            return this.uploaded(FC, IC, zC(IC), cC, this.now() - cC), gC
          }))
        };
        FC("texImage2D", (CC => 6 === CC.length ? dC(CC[5], CC[3], CC[4]) : hC(CC[8], CC[3], CC[4], 1, CC[6], CC[7]))), FC("texSubImage2D", (CC => 7 === CC.length ? dC(CC[6], CC[4], CC[5]) : hC(CC[8], CC[4], CC[5], 1, CC[6], CC[7]))), FC("texImage3D", (CC => hC(CC[9], CC[3], CC[4], CC[5], CC[7], CC[8]))), FC("texSubImage3D", (CC => hC(CC[10], CC[5], CC[6], CC[7], CC[8], CC[9]))), FC("compressedTexImage2D", (CC => TC(CC[6], CC[3], CC[4]))), FC("compressedTexSubImage2D", (CC => TC(CC[7], CC[4], CC[5]))), FC("bufferData", (CC => "number" === typeof CC[1] ? BC(0, CC[1]) : BC(CC[1], 0, CC[3], CC[4]))), FC("bufferSubData", (CC => BC(CC[2], 0, CC[3], CC[4])))
      }
      uploaded(CC, FC, zC, IC, wC) {
        if (this.frame.allocBytes += zC.alloc, 0 !== zC.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += zC.bytes, this.pass.upBytes += zC.bytes, zC.bytes >= 65536 || wC >= 10) {
            const cC = this.tagOf(CC, FC[0]);
            this.ups.push([LC(IC), cC, zC.kind ? `${CC}:${zC.kind}` : CC, zC.w, zC.h, zC.bytes, LC(wC)])
          }
          var cC;
          if (zC.bytes >= 1048576) null === (cC = this.onBigUpload) || void 0 === cC || cC.call(this)
        }
      }
      tagOf(CC, FC) {
        let zC;
        if (CC.startsWith("buffer")) zC = FC !== gC.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(FC) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const CC = FC > gC.j.TEXTURE_CUBE_MAP && FC <= gC.j.TEXTURE_CUBE_MAP + 7 ? gC.j.TEXTURE_CUBE_MAP : FC;
          zC = this.textures.get(65536 * this.unit + CC)
        }
        return zC && this.labels.get(zC) || "?"
      }
      installLinks(CC, FC) {
        FC("shaderSource", ((CC, FC) => {
          let [zC, IC] = FC;
          "string" === typeof IC && this.sources.set(zC, IC)
        })), FC("attachShader", ((CC, FC) => {
          var zC;
          let [IC, wC] = FC;
          const cC = null !== (zC = this.attached.get(IC)) && void 0 !== zC ? zC : [];
          cC.push(wC), this.attached.set(IC, cC)
        })), FC("linkProgram", ((CC, FC) => {
          var zC;
          let [IC] = FC;
          const wC = null !== (zC = this.programs.get(IC)) && void 0 !== zC ? zC : {
            id: this.nextProgram++,
            name: this.nameOf(IC),
            link: null
          };
          this.programs.set(IC, wC), wC.link && null === wC.link[KC] && this.linksPending--, wC.link = [wC.id, wC.name, LC(this.now()), null, null, 0, null], this.linksPending++, this.links.push(wC.link)
        })), CF(CC, "getProgramParameter", ((CC, FC, zC) => {
          var IC;
          const wC = FC[1] === gC.j.LINK_STATUS && this.counted(CC) ? this.programs.get(FC[0]) : void 0;
          if (null !== (null === wC || void 0 === wC || null === (IC = wC.link) || void 0 === IC ? void 0 : IC[KC])) return (0, yC.i)(zC, CC, FC);
          const cC = this.now(),
            kC = (0, yC.i)(zC, CC, FC),
            GC = this.now(),
            vC = wC.link;
          return vC[KC] = LC(GC), vC[YC] = LC(GC - cC), vC[rC] = null === vC[AC] ? 0 : 1, this.linksPending--, kC
        }))
      }
      nameOf(CC) {
        for (const wC of null !== (FC = this.attached.get(CC)) && void 0 !== FC ? FC : []) {
          var FC, zC, IC;
          const CC = null === (zC = gC.E.exec(null !== (IC = this.sources.get(wC)) && void 0 !== IC ? IC : "")) || void 0 === zC ? void 0 : zC[1];
          if (CC) return CC
        }
        return "?"
      }
    }

    function CF(CC, FC, zC) {
      (0, yC.k)(CC, FC, (CC => function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        return zC(this, IC, CC)
      }))
    }
    const FF = 37143;
    class zF {
      constructor(CC) {
        this.fenceSync = CC, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(CC, FC, zC) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const IC = this.fenceSync(CC);
        return null === IC ? (this.skipped++, !1) : (this.pending.push({
          gl: CC,
          sync: IC,
          row: FC,
          doneCol: zC
        }), !0)
      }
      poll(CC, FC) {
        if (0 === this.pending.length) return;
        this.polls++;
        const zC = null === FC || CC - FC > 8;
        let IC = 0;
        for (const wC of this.pending) {
          if (wC.gl.isContextLost()) {
            IC++;
            continue
          }
          const FC = wC.gl.getSyncParameter(wC.sync, 37140);
          if (37144 === FC) break;
          37145 === FC ? (wC.row[wC.doneCol] = LC(CC), wC.row[wC.doneCol + 1] = zC ? 1 : 0, zC && this.lateDone++, wC.gl.deleteSync(wC.sync), IC++) : (wC.row[wC.doneCol + 1] = -1, IC++)
        }
        this.pending.splice(0, IC)
      }
      dropAll() {
        for (const CC of this.pending) CC.gl.isContextLost() || CC.gl.deleteSync(CC.sync);
        this.pending.length = 0
      }
    }

    function IF(CC) {
      return FC => {
        Reflect.apply(CC, FC, [])
      }
    }
    const wF = ["due", "ran", "n"];
    class cF {
      constructor(CC, FC) {
        this.clock = CC, this.FW = FC, this.rows = new XC(wF, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.tn = () => {
          const CC = this.clock.now();
          this.keep(this.due, CC);
          const FC = this.lastRan;
          this.lastRan = CC, this.FW(CC, FC), CC >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(CC) {
        this.stopAtMs = CC, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(CC) {
        this.stopAtMs = CC
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.tn, 4)
      }
      keep(CC, FC) {
        const zC = FC - CC <= 2;
        if (zC && null !== this.run) return this.run[1] = LC(FC), void this.run[2]++;
        const IC = [LC(CC), LC(FC), 1];
        this.run = this.rows.push(IC) && zC ? IC : null
      }
    }
    var gF = zC(1765);
    const yF = 40,
      kF = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      GF = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class vF extends XC {
      constructor() {
        super(kF, 6e3), this.scriptCols = GF, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function pF(CC) {
      const FC = String(null !== CC && void 0 !== CC ? CC : ""),
        zC = FC.search(/[?#]/);
      return (zC < 0 ? FC : FC.slice(0, zC)).slice(0, 300)
    }

    function nF(CC) {
      const FC = String(null !== CC && void 0 !== CC ? CC : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(FC) ? pF(FC) : FC).slice(0, 200)
    }

    function MF(CC) {
      return "number" === typeof CC ? LC(CC) : null
    }

    function NF(CC) {
      const FC = Array.from(CC.scripts);
      return [MF(CC.startTime), MF(CC.duration), MF(CC.blockingDuration), MF(CC.renderStart), MF(CC.styleAndLayoutStart), Math.max(0, FC.length - yF), FC.slice(0, yF).map((CC => {
        var FC, zC, IC, wC;
        return [String(null !== (FC = CC.name) && void 0 !== FC ? FC : "").slice(0, 80), nF(CC.invoker), String(null !== (zC = CC.invokerType) && void 0 !== zC ? zC : ""), pF(CC.sourceURL), String(null !== (IC = CC.sourceFunctionName) && void 0 !== IC ? IC : "").slice(0, 120), null !== (wC = CC.sourceCharPosition) && void 0 !== wC ? wC : null, MF(CC.startTime), MF(CC.executionStart), MF(CC.duration), MF(CC.forcedStyleAndLayoutDuration), MF(CC.pauseDuration)]
      }))]
    }

    function iF() {
      const CC = new vF;
      return CC.supported = null !== (0, gF.e)("long-animation-frame", (FC => {
        CC.push(NF(FC))
      })), CC
    }
    const tF = 12e4,
      JF = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      fF = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      UF = mC(JF, "sub"),
      SF = mC(JF, "done"),
      PF = mC(fF, "f"),
      WF = mC(fF, "done");
    class VF {
      constructor(CC, FC, zC, IC, wC) {
        this.gl = CC, this.clock = zC, this.options = wC, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.tn = (CC, FC) => {
          this.fences.poll(CC, FC), null !== this.until && CC >= this.until && this.endCapture()
        }, this.targetSwitch = CC => {
          if (null === this.until || CC !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const FC = this.gl.pass;
          if (FC.draws + FC.clears + FC.upBytes === 0 || CC.isContextLost()) return;
          const zC = [null, this.segsThisFrame.length, LC(this.clock.now()), null, null, FC.draws, FC.newPipes, FC.upBytes];
          this.fences.put(CC, zC, WF) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(zC), this.record.segs.push(zC))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new zF(FC), this.heartbeat = new cF(zC, this.tn), CC.onTargetSwitch = this.targetSwitch, CC.onBigUpload = this.bigUpload;
        const cC = this.fences;
        this.record = {
          version: 1,
          segFences: wC.segFences,
          get labelled() {
            return CC.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new XC(JF, 12e3),
          segs: new XC(fF, 4e4),
          ups: CC.ups,
          pipes: CC.pipes,
          links: CC.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return cC.polls
            },
            get lateN() {
              return cC.lateDone
            },
            get skipped() {
              return cC.skipped
            }
          },
          loaf: IC
        }
      }
      joined() {
        const CC = this.clock.now();
        this.record.joined.push(LC(CC)), this.setUntil(CC + tF), this.heartbeat.start(CC + tF)
      }
      view() {
        const CC = this.clock.now();
        this.record.view = LC(CC), this.framesSinceView = 0, null !== this.until && (this.setUntil(CC + 25e3), this.heartbeat.stopAt(CC + 25e3))
      }
      frame(CC, FC) {
        const zC = this.gl.takeFrame(),
          wC = this.gl.main,
          cC = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const gC = CC.headerWord(IC.bb.FrameIndex);
        for (const IC of cC) IC[PF] = gC;
        if (null === this.until) return void this.gl.resetPass();
        const yC = CC.headerWord(IC.bb.Pacing) & IC.ub.AheadMask,
          kC = [gC, LC(FC), null, null, null, zC.draws, zC.binds, zC.newPipes, zC.upCalls];
        kC.push(zC.upBytes, zC.allocBytes, zC.readbacks, this.gl.linksPending, yC);
        if ((zC.draws + zC.clears + zC.upCalls + zC.binds > 0 || this.uploadOwed) && null !== wC && !wC.isContextLost()) {
          const CC = LC(this.clock.now());
          this.fences.put(wC, kC, SF) && (kC[UF] = CC, this.lastFenced = kC, zC.flushes > 0 && this.options.flush(wC))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(kC)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(CC) {
        this.until = CC, this.record.until = LC(CC)
      }
      watched() {
        if (null === this.watchedNow) {
          const CC = null !== this.framesSinceView && this.framesSinceView < 300,
            FC = this.lastFenced,
            zC = null === FC || void 0 === FC ? void 0 : FC[UF],
            IC = null !== FC && null === FC[SF] && "number" === typeof zC && this.clock.now() - zC >= 100;
          this.watchedNow = CC || IC
        }
        return this.watchedNow
      }
    }
    let aF = null;

    function HF() {
      if (null !== aF) return aF;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, cC.f)().stallLabels = "1";
      const CC = WebGL2RenderingContext.prototype,
        FC = (zC = CC.fenceSync, CC => Reflect.apply(zC, CC, [FF, 0]));
      var zC;
      const IC = {
          flush: IF(CC.flush),
          segFences: "0" !== (0, wC.n)("stallSegs")
        },
        gC = new oC;
      gC.install(CC);
      const yC = {
        now: () => performance.now(),
        setTimeout: (CC, FC) => window.setTimeout(CC, FC),
        clearTimeout: CC => {
          window.clearTimeout(CC)
        }
      };
      return aF = new VF(gC, FC, yC, iF(), IC), window.bloxdStall = aF.record, aF
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);