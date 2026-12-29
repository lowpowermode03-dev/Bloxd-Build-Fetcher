export const id = 122;
export const ids = [122];
export const modules = {
  8389: (hh, bh, Bh) => {
    Bh.d(bh, {
      $b: () => Tb,
      $c: () => Hb,
      Ac: () => wh,
      Ad: () => ph,
      Bb: () => xh.Z,
      Bc: () => tb,
      Be: () => Zh,
      C: () => Yh,
      Cb: () => Dh,
      Cd: () => xh.Cc,
      Ce: () => sh,
      D: () => xh.y,
      Ec: () => Vh.n,
      Ed: () => xh.Ec,
      Ee: () => wb,
      Fd: () => bb,
      Gb: () => Zb,
      Gc: () => Kh,
      Ge: () => Hh,
      H: () => fb,
      Hd: () => xh.Ic,
      Ib: () => nh,
      Id: () => kh,
      J: () => Ih,
      Jc: () => Ob,
      Kb: () => xh._,
      M: () => Oh,
      Md: () => Xh,
      Nc: () => xh.Cb,
      Nd: () => ob,
      Ob: () => Gh,
      P: () => ah,
      Pb: () => Bb,
      Qc: () => xh.Eb,
      Rb: () => Mh,
      Rc: () => xh.Ib,
      Rd: () => ch,
      T: () => Xb,
      U: () => Eh,
      Ub: () => xh.cb,
      Vc: () => xh.Kb,
      Vd: () => jh,
      Wb: () => xb,
      Wd: () => zh,
      X: () => xh.G,
      Xb: () => kb,
      Xc: () => xh.Lb,
      Yd: () => yh,
      Z: () => Rh,
      Zc: () => xh.Ub,
      _b: () => xh.eb,
      _c: () => Kb,
      ab: () => xh.J,
      bb: () => hb,
      bc: () => xh.lb,
      be: () => eh,
      c: () => xh.d,
      cd: () => vb,
      ec: () => Vh.f,
      ed: () => xh.Wb,
      ee: () => rh,
      f: () => xh.g,
      fb: () => xh.K,
      fd: () => xh.Zb,
      g: () => xh.k,
      gd: () => xh.bc,
      hc: () => Qh,
      i: () => xh.l,
      id: () => uh,
      ie: () => Ph,
      jb: () => Ah,
      kc: () => qh,
      lb: () => xh.R,
      ld: () => xh.mc,
      m: () => Vb,
      me: () => nb,
      ob: () => xh.V,
      oc: () => Jh,
      oe: () => mb,
      p: () => fh,
      pd: () => xh.nc,
      qc: () => dh,
      r: () => xh.n,
      rb: () => xh.W,
      rc: () => xh.pb,
      re: () => lh,
      sb: () => oh,
      sd: () => xh.pc,
      se: () => Uh,
      tc: () => Sh,
      te: () => Fh,
      u: () => xh.o,
      w: () => th,
      wb: () => mh,
      wc: () => Ch,
      wd: () => xh.wc,
      we: () => gh,
      xd: () => xh.xc,
      y: () => Wb,
      yc: () => Rb,
      yd: () => xh.yc,
      ye: () => Nh,
      z: () => Lh,
      zb: () => xh.Y,
      zd: () => Wh
    });
    var xh = Bh(8393),
      Vh = Bh(4835);
    const kh = Math.round(1e3 / xh.Ic),
      Oh = 4,
      vh = 2;

    function Zh() {
      return crypto.getRandomValues(new Uint32Array(vh))
    }
    const Rh = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      nh = 16,
      oh = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Wh = 3,
      Th = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Hh(hh) {
      return (hh.nametagsHidden ? ih.NametagsHidden : 0) | (hh.crouchToggle ? ih.CrouchToggle : 0) | (hh.bhopDisabled ? ih.BhopDisabled : 0) | (hh.disableBobbing ? ih.DisableBobbing : 0) | (hh.ezTowering ? ih.EzTowering | ih.EzTowerJump : 0) | (hh.ezBridging ? ih.EzBridging : 0) | (hh.showChunkBorders ? ih.ShowChunkBorders : 0) | (hh.touchWalk ? ih.TouchWalk : 0) | (hh.edgeGuard ? ih.EdgeGuard : 0) | (hh.plainOthers ? ih.PlainOthers : 0)
    }
    const th = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      fh = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Xh = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Kh = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      mh = 5,
      wh = 4294967295;

    function lh(hh) {
      const bh = {
        off: 0,
        lit: Th.CellLight,
        all: Th.CellLight | Th.CellLightUnlit
      } [hh.cellLight];
      return (hh.showFog ? Th.ShowFog : 0) | (hh.lighting ? Th.Lighting : 0) | (hh.chunkFade ? Th.ChunkFade : 0) | bh
    }
    const Ch = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      ih = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      Yh = {
        Release: 1,
        KeepTouches: 2
      },
      Qh = {
        Point: 1,
        Stamped: 2
      },
      Lh = {
        Add: 1,
        Clear: 2
      },
      ph = 1,
      dh = 8,
      Ih = 16777215,
      Jh = 4,
      Sh = {
        Resume: 1
      },
      ah = {
        Held: 1
      };

    function Nh(hh, bh) {
      return (hh | bh << 8) >>> 0
    }

    function gh(hh) {
      return 255 & hh
    }

    function Fh(hh) {
      return hh >>> 8
    }

    function sh(hh) {
      return hh + 3 & -4
    }
    const qh = 16777216,
      zh = 20;
    const ch = 8,
      Dh = 8,
      jh = 16777216,
      eh = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Gh = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      yh = 16,
      Ph = {
        Lost: 0,
        Gone: 1
      },
      rh = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Uh(hh) {
      return hh === rh.WorldgenSeed || hh === rh.Generate
    }
    const Ah = 4,
      Mh = 99,
      Eh = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      uh = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      hb = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      bb = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      Bb = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      xb = 12,
      Vb = 16,
      kb = 4,
      Ob = 12,
      vb = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Zb = 4,
      Rb = 8,
      nb = 8,
      ob = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Wb = {
        Crit: 1,
        HitSelf: 2
      },
      Tb = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Hb = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      tb = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      fb = 12,
      Xb = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Kb = 67108864;

    function mb(hh) {
      for (const [bh, Bh] of Object.entries(xh.G))
        if (Bh === hh) return bh;
      return `Unknown${hh}`
    }

    function wb(hh) {
      return {
        status: hh[xh.Z.Status],
        lastError: hh[xh.Z.LastError],
        lastErrorDetail: hh[xh.Z.LastErrorDetail],
        errorCount: hh[xh.Z.ErrorCount],
        frameIndex: hh[xh.Z.FrameIndex],
        tickIndex: hh[xh.Z.TickIndex],
        renderPending: hh[xh.Z.RenderPending],
        firstView: hh[xh.Z.FirstView],
        chunksCancelled: hh[xh.Z.ChunksCancelled]
      }
    }
  },
  8387: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh,
      k: () => Vh
    });
    var xh = Bh(8389);

    function Vh(hh) {
      return "none" !== hh
    }

    function kh(hh, bh) {
      if (!hh) return "none";
      switch (bh) {
        case xh.rb.Drawn:
          return "drawn";
        case xh.rb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Oh(hh) {
      return "drawn" === hh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);