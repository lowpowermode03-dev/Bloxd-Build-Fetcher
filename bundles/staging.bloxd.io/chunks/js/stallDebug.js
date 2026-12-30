export const id = 77;
export const ids = [77];
export const modules = {
  8272: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => WD,
      D: () => wD,
      E: () => PD,
      H: () => eD,
      L: () => kD,
      M: () => VD,
      P: () => bD,
      b: () => nD,
      c: () => sD,
      d: () => ID,
      g: () => cD,
      h: () => FD,
      i: () => vD,
      l: () => uD,
      n: () => yD,
      o: () => mD,
      p: () => SD,
      s: () => jD,
      v: () => TD,
      z: () => CD
    });
    const cD = {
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
      mD = "_vs2fs_location0";

    function kD(DD) {
      return DD.replace(`\nvec3 ${mD} = vec3(0);\n`, `\nout vec3 ${mD};\n`)
    }
    const TD = 0,
      vD = 4,
      nD = 6,
      sD = [0, 1, 2, 0, 2, 3],
      ID = 2048,
      uD = 4,
      yD = 256,
      SD = 64,
      CD = 268435456,
      FD = 65536,
      jD = /^#version [^\n]*\/\/ program (\S+)$/m;

    function VD(DD) {
      return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
    }
    const eD = [],
      bD = new WeakMap,
      WD = new WeakMap,
      wD = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let MD = 1;
    const AD = new WeakMap;

    function PD(DD) {
      if (null === DD) return 0;
      let ED = AD.get(DD);
      return void 0 === ED && (ED = MD++, AD.set(DD, ED)), ED
    }
  },
  8277: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD,
      g: () => TD,
      j: () => vD
    });
    var cD = aD(8279);
    const mD = 20,
      kD = 24,
      TD = Reflect.apply;

    function vD(DD, ED, aD) {
      if (!DD) return;
      const mD = DD[ED];
      if ("function" === typeof mD) {
        const kD = aD(mD);
        DD[ED] = kD, (0, cD.l)(kD, mD)
      }
    }
  },
  56317: (DD, ED, aD) => {
    aD.d(ED, {
      startStallDebug: () => ME
    });
    var cD = aD(8578),
      mD = aD(2381),
      kD = aD(7659),
      TD = aD(8272),
      vD = aD(8277);
    const nD = 5121,
      sD = 5120,
      ID = 5125,
      uD = 5124,
      yD = 5126,
      SD = 32819,
      CD = 32820,
      FD = 33635,
      jD = 33640,
      VD = 35899,
      eD = 35902,
      bD = 34042,
      WD = 36269,
      wD = 33319,
      MD = 33320,
      AD = 6410,
      PD = 6407,
      ND = 36248,
      GD = 6408,
      tD = 36249,
      KD = new Map([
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

    function HD(DD, ED) {
      switch (ED) {
        case SD:
        case CD:
        case FD:
          return 2;
        case jD:
        case VD:
        case eD:
        case bD:
          return 4;
        case WD:
          return 8
      }
      return (ED === nD || ED === sD ? 1 : ED === yD || ED === ID || ED === uD ? 4 : 2) * function(DD) {
        switch (DD) {
          case wD:
          case MD:
          case AD:
            return 2;
          case PD:
          case ND:
            return 3;
          case GD:
          case tD:
            return 4;
          default:
            return 1
        }
      }(DD)
    }

    function QD(DD) {
      var ED;
      return null !== (ED = KD.get(DD)) && void 0 !== ED ? ED : 4
    }

    function rD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        kD = 0;
      for (let TD = 0; TD < Math.max(1, ED); TD++) kD += Math.max(1, aD >> TD) * Math.max(1, cD >> TD) * mD;
      return kD * QD(DD)
    }

    function qD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (DD instanceof ArrayBuffer) return DD.byteLength;
      if (!ArrayBuffer.isView(DD)) return 0;
      const cD = "BYTES_PER_ELEMENT" in DD ? DD.BYTES_PER_ELEMENT : 1,
        mD = DD.byteLength / cD,
        kD = aD > 0 ? aD : mD - ED;
      return Math.max(0, kD) * cD
    }

    function BD(DD) {
      return "number" === typeof DD ? DD : 0
    }

    function JD(DD, ED, aD, cD, mD) {
      var kD, TD, vD;
      const nD = function(DD) {
          var ED, aD, cD, mD, kD, TD, vD, nD;
          if ("object" !== typeof DD || null === DD || ArrayBuffer.isView(DD)) return null;
          const sD = null !== (ED = null === (aD = DD.constructor) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : "image",
            ID = DD,
            uD = null !== (cD = null !== (mD = null !== (kD = ID.naturalWidth) && void 0 !== kD ? kD : ID.videoWidth) && void 0 !== mD ? mD : ID.displayWidth) && void 0 !== cD ? cD : ID.width,
            yD = null !== (TD = null !== (vD = null !== (nD = ID.naturalHeight) && void 0 !== nD ? nD : ID.videoHeight) && void 0 !== vD ? vD : ID.displayHeight) && void 0 !== TD ? TD : ID.height;
          return "number" !== typeof uD || "number" !== typeof yD ? null : {
            kind: sD,
            width: uD,
            height: yD
          }
        }(DD),
        sD = "number" === typeof cD ? cD : null !== (kD = null === nD || void 0 === nD ? void 0 : nD.width) && void 0 !== kD ? kD : 0,
        ID = "number" === typeof mD ? mD : null !== (TD = null === nD || void 0 === nD ? void 0 : nD.height) && void 0 !== TD ? TD : 0;
      return {
        bytes: sD * ID * HD(BD(ED), BD(aD)),
        alloc: 0,
        w: sD,
        h: ID,
        kind: null !== (vD = null === nD || void 0 === nD ? void 0 : nD.kind) && void 0 !== vD ? vD : "image"
      }
    }

    function RD(DD, ED, aD, cD, mD, kD) {
      const TD = BD(ED),
        vD = BD(aD),
        nD = TD * vD * Math.max(1, BD(cD)) * HD(BD(mD), BD(kD));
      return null === DD || void 0 === DD ? {
        bytes: 0,
        alloc: nD,
        w: TD,
        h: vD,
        kind: ""
      } : "number" === typeof DD ? {
        bytes: nD,
        alloc: 0,
        w: TD,
        h: vD,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(DD) ? {
        bytes: nD,
        alloc: 0,
        w: TD,
        h: vD,
        kind: ""
      } : JD(DD, mD, kD, TD, vD)
    }

    function XD(DD, ED, aD) {
      return {
        bytes: "number" === typeof DD ? DD : qD(DD),
        alloc: 0,
        w: BD(ED),
        h: BD(aD),
        kind: "compressed"
      }
    }

    function oD(DD, ED, aD, cD) {
      return {
        bytes: qD(DD, BD(aD), BD(cD)),
        alloc: ED,
        w: null,
        h: null,
        kind: ""
      }
    }
    class LD {
      constructor(DD, ED) {
        this.cols = DD, this.max = ED, this.rows = [], this.dropped = 0
      }
      push(DD) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(DD), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function xD(DD, ED) {
      return DD.indexOf(ED)
    }

    function iD(DD) {
      return Math.round(10 * DD) / 10
    }
    const zD = 5e3,
      fD = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      lD = ["at", "key", "pipe"],
      hD = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      YD = xD(hD, "read"),
      UD = xD(hD, "statusMs"),
      pD = xD(hD, "drawnBefore"),
      gD = xD(hD, "firstDrawAt");
    class ZD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = DD, this.frame = {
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
        }, this.ups = new LD(fD, zD), this.pipes = new LD(lD, zD), this.links = new LD(hD, zD), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(DD) {
        return null === this.main || DD === this.main
      }
      takeFrame() {
        const DD = this.frame;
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
        }, DD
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
      install(DD) {
        const ED = (ED, aD) => {
          OD(DD, ED, ((DD, ED, cD) => (this.counted(DD) && aD(DD, ED), (0, vD.g)(cD, DD, ED))))
        };
        OD(DD, "fenceSync", ((DD, ED, aD) => (this.main = DD, (0, vD.g)(aD, DD, ED))));
        for (const aD of ["createTexture", "createBuffer"]) OD(DD, aD, ((DD, ED, aD) => {
          var cD;
          const mD = (0, vD.g)(aD, DD, ED),
            kD = null === (cD = window.bloxdRenderDebug) || void 0 === cD ? void 0 : cD.stallLabel;
          return null !== mD && "object" === typeof mD && kD && (this.labels.set(mD, kD), this.labelled++), mD
        }));
        ED("activeTexture", ((DD, ED) => {
          let [aD] = ED;
          this.unit = aD - TD.g.TEXTURE0
        })), ED("bindTexture", ((DD, ED) => {
          let [aD, cD] = ED;
          this.frame.binds++, this.textures.set(65536 * this.unit + aD, cD)
        }));
        for (const aD of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) ED(aD, ((DD, ED) => {
          this.frame.binds++;
          const cD = "bindBuffer" === aD ? ED[1] : ED[2];
          ED[0] === TD.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = cD : this.elements.set(this.vao, cD) : this.buffers.set(ED[0], cD)
        }));
        ED("bindVertexArray", ((DD, ED) => {
          let [aD] = ED;
          this.frame.binds++, this.vao = null !== aD && void 0 !== aD ? aD : null
        })), ED("bindSampler", (() => {
          this.frame.binds++
        })), ED("useProgram", ((DD, ED) => {
          let [aD] = ED;
          this.frame.binds++, this.program = null !== aD && void 0 !== aD ? aD : null
        })), ED("bindFramebuffer", ((DD, ED) => {
          let [aD, cD] = ED;
          if (this.frame.binds++, aD !== TD.g.FRAMEBUFFER && aD !== TD.g.DRAW_FRAMEBUFFER) return;
          const mD = null !== cD && void 0 !== cD ? cD : null;
          var kD;
          mD !== this.drawTarget && (null === (kD = this.onTargetSwitch) || void 0 === kD || kD.call(this, DD));
          this.drawTarget = mD
        }));
        for (const aD of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) ED(aD, (() => {
          this.draw()
        }));
        for (const aD of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) ED(aD, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        ED("flush", (() => {
          this.frame.flushes++
        }));
        for (const aD of ["readPixels", "getBufferSubData"]) ED(aD, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(ED), this.installUploads(DD), this.installLinks(DD, ED), OD(DD, "getExtension", ((DD, ED, aD) => {
          const cD = (0, vD.g)(aD, DD, ED);
          return "WEBGL_multi_draw" === ED[0] && null !== cD && "object" === typeof cD && this.wrapMultiDraw(DD, cD), cD
        }))
      }
      draw() {
        var DD, ED;
        this.frame.draws++, this.pass.draws++;
        const aD = this.program;
        if (null === aD || this.drawn.has(aD)) return;
        this.drawn.add(aD), this.frame.newPipes++, this.pass.newPipes++;
        const cD = iD(this.now()),
          mD = this.programs.get(aD);
        null !== mD && void 0 !== mD && mD.link && null === mD.link[gD] && (mD.link[gD] = cD), this.pipes.push([cD, null !== (DD = null === mD || void 0 === mD ? void 0 : mD.name) && void 0 !== DD ? DD : "?", null !== (ED = null === mD || void 0 === mD ? void 0 : mD.id) && void 0 !== ED ? ED : 0])
      }
      wrapMultiDraw(DD, ED) {
        var aD = this;
        const cD = ED;
        if (!cD.bloxdStall) {
          cD.bloxdStall = !0;
          for (const mD of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const kD = cD[mD];
            "function" === typeof kD && (cD[mD] = function() {
              aD.counted(DD) && aD.draw();
              for (var cD = arguments.length, mD = new Array(cD), TD = 0; TD < cD; TD++) mD[TD] = arguments[TD];
              return (0, vD.g)(kD, ED, mD)
            })
          }
        }
      }
      installAllocations(DD) {
        DD("texStorage2D", ((DD, ED) => {
          const [, aD, cD, mD, kD] = ED;
          this.frame.allocBytes += rD(cD, aD, mD, kD)
        })), DD("texStorage3D", ((DD, ED) => {
          const [, aD, cD, mD, kD, TD] = ED;
          this.frame.allocBytes += rD(cD, aD, mD, kD, TD)
        })), DD("renderbufferStorage", ((DD, ED) => {
          const [, aD, cD, mD] = ED;
          this.frame.allocBytes += cD * mD * QD(aD)
        })), DD("renderbufferStorageMultisample", ((DD, ED) => {
          const [, aD, cD, mD, kD] = ED;
          this.frame.allocBytes += Math.max(1, aD) * mD * kD * QD(cD)
        }))
      }
      installUploads(DD) {
        const ED = (ED, aD) => {
          OD(DD, ED, ((DD, cD, mD) => {
            if (!this.counted(DD)) return (0, vD.g)(mD, DD, cD);
            const kD = this.now(),
              TD = (0, vD.g)(mD, DD, cD);
            return this.uploaded(ED, cD, aD(cD), kD, this.now() - kD), TD
          }))
        };
        ED("texImage2D", (DD => 6 === DD.length ? JD(DD[5], DD[3], DD[4]) : RD(DD[8], DD[3], DD[4], 1, DD[6], DD[7]))), ED("texSubImage2D", (DD => 7 === DD.length ? JD(DD[6], DD[4], DD[5]) : RD(DD[8], DD[4], DD[5], 1, DD[6], DD[7]))), ED("texImage3D", (DD => RD(DD[9], DD[3], DD[4], DD[5], DD[7], DD[8]))), ED("texSubImage3D", (DD => RD(DD[10], DD[5], DD[6], DD[7], DD[8], DD[9]))), ED("compressedTexImage2D", (DD => XD(DD[6], DD[3], DD[4]))), ED("compressedTexSubImage2D", (DD => XD(DD[7], DD[4], DD[5]))), ED("bufferData", (DD => "number" === typeof DD[1] ? oD(0, DD[1]) : oD(DD[1], 0, DD[3], DD[4]))), ED("bufferSubData", (DD => oD(DD[2], 0, DD[3], DD[4])))
      }
      uploaded(DD, ED, aD, cD, mD) {
        if (this.frame.allocBytes += aD.alloc, 0 !== aD.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += aD.bytes, this.pass.upBytes += aD.bytes, aD.bytes >= 65536 || mD >= 10) {
            const kD = this.tagOf(DD, ED[0]);
            this.ups.push([iD(cD), kD, aD.kind ? `${DD}:${aD.kind}` : DD, aD.w, aD.h, aD.bytes, iD(mD)])
          }
          var kD;
          if (aD.bytes >= 1048576) null === (kD = this.onBigUpload) || void 0 === kD || kD.call(this)
        }
      }
      tagOf(DD, ED) {
        let aD;
        if (DD.startsWith("buffer")) aD = ED !== TD.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ED) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const DD = ED > TD.g.TEXTURE_CUBE_MAP && ED <= TD.g.TEXTURE_CUBE_MAP + 7 ? TD.g.TEXTURE_CUBE_MAP : ED;
          aD = this.textures.get(65536 * this.unit + DD)
        }
        return aD && this.labels.get(aD) || "?"
      }
      installLinks(DD, ED) {
        ED("shaderSource", ((DD, ED) => {
          let [aD, cD] = ED;
          "string" === typeof cD && this.sources.set(aD, cD)
        })), ED("attachShader", ((DD, ED) => {
          var aD;
          let [cD, mD] = ED;
          const kD = null !== (aD = this.attached.get(cD)) && void 0 !== aD ? aD : [];
          kD.push(mD), this.attached.set(cD, kD)
        })), ED("linkProgram", ((DD, ED) => {
          var aD;
          let [cD] = ED;
          const mD = null !== (aD = this.programs.get(cD)) && void 0 !== aD ? aD : {
            id: this.nextProgram++,
            name: this.nameOf(cD),
            link: null
          };
          this.programs.set(cD, mD), mD.link && null === mD.link[YD] && this.linksPending--, mD.link = [mD.id, mD.name, iD(this.now()), null, null, 0, null], this.linksPending++, this.links.push(mD.link)
        })), OD(DD, "getProgramParameter", ((DD, ED, aD) => {
          var cD;
          const mD = ED[1] === TD.g.LINK_STATUS && this.counted(DD) ? this.programs.get(ED[0]) : void 0;
          if (null !== (null === mD || void 0 === mD || null === (cD = mD.link) || void 0 === cD ? void 0 : cD[YD])) return (0, vD.g)(aD, DD, ED);
          const kD = this.now(),
            nD = (0, vD.g)(aD, DD, ED),
            sD = this.now(),
            ID = mD.link;
          return ID[YD] = iD(sD), ID[UD] = iD(sD - kD), ID[pD] = null === ID[gD] ? 0 : 1, this.linksPending--, nD
        }))
      }
      nameOf(DD) {
        for (const mD of null !== (ED = this.attached.get(DD)) && void 0 !== ED ? ED : []) {
          var ED, aD, cD;
          const DD = null === (aD = TD.s.exec(null !== (cD = this.sources.get(mD)) && void 0 !== cD ? cD : "")) || void 0 === aD ? void 0 : aD[1];
          if (DD) return DD
        }
        return "?"
      }
    }

    function OD(DD, ED, aD) {
      (0, vD.j)(DD, ED, (DD => function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        return aD(this, cD, DD)
      }))
    }
    const dD = 37143;
    class DE {
      constructor(DD) {
        this.fenceSync = DD, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(DD, ED, aD) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const cD = this.fenceSync(DD);
        return null === cD ? (this.skipped++, !1) : (this.pending.push({
          gl: DD,
          sync: cD,
          row: ED,
          doneCol: aD
        }), !0)
      }
      poll(DD, ED) {
        if (0 === this.pending.length) return;
        this.polls++;
        const aD = null === ED || DD - ED > 8;
        let cD = 0;
        for (const mD of this.pending) {
          if (mD.gl.isContextLost()) {
            cD++;
            continue
          }
          const ED = mD.gl.getSyncParameter(mD.sync, 37140);
          if (37144 === ED) break;
          37145 === ED ? (mD.row[mD.doneCol] = iD(DD), mD.row[mD.doneCol + 1] = aD ? 1 : 0, aD && this.lateDone++, mD.gl.deleteSync(mD.sync), cD++) : (mD.row[mD.doneCol + 1] = -1, cD++)
        }
        this.pending.splice(0, cD)
      }
      dropAll() {
        for (const DD of this.pending) DD.gl.isContextLost() || DD.gl.deleteSync(DD.sync);
        this.pending.length = 0
      }
    }

    function EE(DD) {
      return ED => {
        Reflect.apply(DD, ED, [])
      }
    }
    const aE = ["due", "ran", "n"];
    class cE {
      constructor(DD, ED) {
        this.clock = DD, this.wW = ED, this.rows = new LD(aE, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.My = () => {
          const DD = this.clock.now();
          this.keep(this.due, DD);
          const ED = this.lastRan;
          this.lastRan = DD, this.wW(DD, ED), DD >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(DD) {
        this.stopAtMs = DD, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(DD) {
        this.stopAtMs = DD
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.My, 4)
      }
      keep(DD, ED) {
        const aD = ED - DD <= 2;
        if (aD && null !== this.run) return this.run[1] = iD(ED), void this.run[2]++;
        const cD = [iD(DD), iD(ED), 1];
        this.run = this.rows.push(cD) && aD ? cD : null
      }
    }
    var mE = aD(1734);
    const kE = 40,
      TE = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      vE = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class nE extends LD {
      constructor() {
        super(TE, 6e3), this.scriptCols = vE, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function sE(DD) {
      const ED = String(null !== DD && void 0 !== DD ? DD : ""),
        aD = ED.search(/[?#]/);
      return (aD < 0 ? ED : ED.slice(0, aD)).slice(0, 300)
    }

    function IE(DD) {
      const ED = String(null !== DD && void 0 !== DD ? DD : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(ED) ? sE(ED) : ED).slice(0, 200)
    }

    function uE(DD) {
      return "number" === typeof DD ? iD(DD) : null
    }

    function yE() {
      const DD = new nE;
      return DD.supported = null !== (0, mE.e)("long-animation-frame", (ED => {
        DD.push(function(DD) {
          const ED = Array.from(DD.scripts);
          return [uE(DD.startTime), uE(DD.duration), uE(DD.blockingDuration), uE(DD.renderStart), uE(DD.styleAndLayoutStart), Math.max(0, ED.length - kE), ED.slice(0, kE).map((DD => {
            var ED, aD, cD, mD;
            return [String(null !== (ED = DD.name) && void 0 !== ED ? ED : "").slice(0, 80), IE(DD.invoker), String(null !== (aD = DD.invokerType) && void 0 !== aD ? aD : ""), sE(DD.sourceURL), String(null !== (cD = DD.sourceFunctionName) && void 0 !== cD ? cD : "").slice(0, 120), null !== (mD = DD.sourceCharPosition) && void 0 !== mD ? mD : null, uE(DD.startTime), uE(DD.executionStart), uE(DD.duration), uE(DD.forcedStyleAndLayoutDuration), uE(DD.pauseDuration)]
          }))]
        }(ED))
      })), DD
    }
    const SE = 12e4,
      CE = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      FE = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      jE = xD(CE, "sub"),
      VE = xD(CE, "done"),
      eE = xD(FE, "f"),
      bE = xD(FE, "done");
    class WE {
      constructor(DD, ED, aD, cD, mD) {
        this.gl = DD, this.clock = aD, this.options = mD, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.My = (DD, ED) => {
          this.fences.poll(DD, ED), null !== this.until && DD >= this.until && this.endCapture()
        }, this.targetSwitch = DD => {
          if (null === this.until || DD !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const ED = this.gl.pass;
          if (ED.draws + ED.clears + ED.upBytes === 0 || DD.isContextLost()) return;
          const aD = [null, this.segsThisFrame.length, iD(this.clock.now()), null, null, ED.draws, ED.newPipes, ED.upBytes];
          this.fences.put(DD, aD, bE) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(aD), this.record.segs.push(aD))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new DE(ED), this.heartbeat = new cE(aD, this.My), DD.onTargetSwitch = this.targetSwitch, DD.onBigUpload = this.bigUpload;
        const kD = this.fences;
        this.record = {
          version: 1,
          segFences: mD.segFences,
          get labelled() {
            return DD.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new LD(CE, 12e3),
          segs: new LD(FE, 4e4),
          ups: DD.ups,
          pipes: DD.pipes,
          links: DD.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return kD.polls
            },
            get lateN() {
              return kD.lateDone
            },
            get skipped() {
              return kD.skipped
            }
          },
          loaf: cD
        }
      }
      joined() {
        const DD = this.clock.now();
        this.record.joined.push(iD(DD)), this.setUntil(DD + SE), this.heartbeat.start(DD + SE)
      }
      view() {
        const DD = this.clock.now();
        this.record.view = iD(DD), this.framesSinceView = 0, null !== this.until && (this.setUntil(DD + 25e3), this.heartbeat.stopAt(DD + 25e3))
      }
      frame(DD, ED) {
        const aD = this.gl.takeFrame(),
          mD = this.gl.main,
          kD = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const TD = DD.headerWord(cD.lb.FrameIndex);
        for (const cD of kD) cD[eE] = TD;
        if (null === this.until) return void this.gl.resetPass();
        const vD = DD.headerWord(cD.lb.Pacing) & cD.Lb.AheadMask,
          nD = [TD, iD(ED), null, null, null, aD.draws, aD.binds, aD.newPipes, aD.upCalls];
        nD.push(aD.upBytes, aD.allocBytes, aD.readbacks, this.gl.linksPending, vD);
        if ((aD.draws + aD.clears + aD.upCalls + aD.binds > 0 || this.uploadOwed) && null !== mD && !mD.isContextLost()) {
          const DD = iD(this.clock.now());
          this.fences.put(mD, nD, VE) && (nD[jE] = DD, this.lastFenced = nD, aD.flushes > 0 && this.options.flush(mD))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(nD)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(DD) {
        this.until = DD, this.record.until = iD(DD)
      }
      watched() {
        if (null === this.watchedNow) {
          const DD = null !== this.framesSinceView && this.framesSinceView < 300,
            ED = this.lastFenced,
            aD = null === ED || void 0 === ED ? void 0 : ED[jE],
            cD = null !== ED && null === ED[VE] && "number" === typeof aD && this.clock.now() - aD >= 100;
          this.watchedNow = DD || cD
        }
        return this.watchedNow
      }
    }
    let wE = null;

    function ME() {
      if (null !== wE) return wE;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, kD.i)().stallLabels = "1";
      const DD = WebGL2RenderingContext.prototype,
        ED = (aD = DD.fenceSync, DD => Reflect.apply(aD, DD, [dD, 0]));
      var aD;
      const cD = {
          flush: EE(DD.flush),
          segFences: "0" !== (0, mD.l)("stallSegs")
        },
        TD = new ZD;
      TD.install(DD);
      const vD = {
        now: () => performance.now(),
        setTimeout: (DD, ED) => window.setTimeout(DD, ED),
        clearTimeout: DD => {
          window.clearTimeout(DD)
        }
      };
      return wE = new WE(TD, ED, vD, yE(), cD), window.bloxdStall = wE.record, wE
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);