export const id = 123;
export const ids = [123];
export const modules = {
  8528: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => am.N,
      $b: () => Em,
      $c: () => am.jc,
      $d: () => Bm,
      Ab: () => Km,
      Ac: () => am.Sb,
      Ad: () => am.Kc,
      B: () => om,
      C: () => am.v,
      Cb: () => am.kb,
      Ce: () => Um,
      Dc: () => am.Vb,
      De: () => Ym,
      Ed: () => am.Nc,
      Fb: () => Wm,
      G: () => Dx,
      Gb: () => ax,
      H: () => sm,
      Hc: () => am.Yb,
      Hd: () => Qx,
      He: () => Im,
      I: () => nm,
      Ib: () => Rm,
      Ie: () => Jx,
      J: () => hm,
      Lb: () => am.nb,
      Lc: () => am.fc,
      Ld: () => am.Tc,
      Le: () => bm,
      N: () => ux,
      Nb: () => Xx,
      O: () => Hm,
      Ob: () => nx,
      Oc: () => Px,
      Od: () => Om,
      Pb: () => am.rb,
      Pd: () => um,
      R: () => am.I,
      Rc: () => bx,
      Sb: () => Fx,
      Sd: () => yx,
      U: () => cm,
      Vc: () => Yx,
      Wb: () => am.yb,
      Wd: () => pm,
      X: () => am.L,
      Xb: () => Xm.e,
      Yd: () => Mm,
      Z: () => xx,
      Zc: () => am.gc,
      _b: () => Sm,
      _c: () => am.ic,
      ab: () => Cm,
      ae: () => jm,
      bc: () => Gm,
      c: () => am.b,
      cb: () => am.Z,
      dd: () => mx,
      eb: () => am.$,
      ec: () => dm,
      ed: () => am.oc,
      ee: () => im,
      f: () => am.e,
      gc: () => am.Bb,
      gd: () => am.rc,
      h: () => am.h,
      hc: () => fm,
      hd: () => am.vc,
      he: () => zm,
      ib: () => am.bb,
      jc: () => Zm,
      k: () => am.i,
      ke: () => qm,
      lb: () => ym,
      lc: () => cx,
      ld: () => am.Cc,
      m: () => Ox,
      mb: () => tm,
      mc: () => Jm,
      me: () => Kx,
      n: () => Dm,
      ne: () => tx,
      ob: () => am.eb,
      oc: () => Vx,
      oe: () => Am,
      p: () => am.m,
      pd: () => am.Fc,
      q: () => am.n,
      qb: () => am.gb,
      qc: () => Xm.j,
      rc: () => Pm,
      re: () => Lm,
      s: () => Vm,
      sd: () => am.Jc,
      tc: () => gx,
      u: () => ex,
      ub: () => lm,
      ue: () => wm,
      vc: () => am.Nb,
      wd: () => em,
      xb: () => vx,
      xd: () => rm,
      y: () => Tm,
      yc: () => am.Qb,
      ye: () => Nm
    });
    var am = Qm(8532),
      Xm = Qm(5031);
    const Om = Math.round(1e3 / am.Tc),
      nm = 4,
      gm = 2;

    function Ym() {
      return crypto.getRandomValues(new Uint32Array(gm))
    }
    const cm = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Km = 16,
      ym = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      em = 3,
      Fm = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function bm(mm) {
      return (mm.nametagsHidden ? km.NametagsHidden : 0) | (mm.crouchToggle ? km.CrouchToggle : 0) | (mm.bhopDisabled ? km.BhopDisabled : 0) | (mm.disableBobbing ? km.DisableBobbing : 0) | (mm.ezTowering ? km.EzTowering | km.EzTowerJump : 0) | (mm.ezBridging ? km.EzBridging : 0) | (mm.showChunkBorders ? km.ShowChunkBorders : 0) | (mm.touchWalk ? km.TouchWalk : 0) | (mm.edgeGuard ? km.EdgeGuard : 0) | (mm.plainOthers ? km.PlainOthers : 0)
    }
    const Vm = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Dm = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      um = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Pm = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      tm = 5,
      Jm = 4294967295;

    function Am(mm) {
      const xm = {
        off: 0,
        lit: Fm.CellLight,
        all: Fm.CellLight | Fm.CellLightUnlit
      } [mm.cellLight];
      return (mm.showFog ? Fm.ShowFog : 0) | (mm.lighting ? Fm.Lighting : 0) | (mm.chunkFade ? Fm.ChunkFade : 0) | xm
    }
    const Zm = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      km = {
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
      om = {
        Release: 1,
        KeepTouches: 2
      },
      Sm = {
        Point: 1,
        Stamped: 2
      },
      Tm = {
        Add: 1,
        Clear: 2
      },
      rm = 1,
      dm = 8,
      sm = 16777215,
      Gm = 4,
      fm = {
        Resume: 1
      },
      hm = {
        Held: 1
      };

    function Um(mm, xm) {
      return (mm | xm << 8) >>> 0
    }

    function Nm(mm) {
      return 255 & mm
    }

    function wm(mm) {
      return mm >>> 8
    }

    function Im(mm) {
      return mm + 3 & -4
    }
    const Em = 16777216,
      Bm = 20;
    const pm = 8,
      lm = 8,
      Mm = 16777216,
      im = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Wm = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      jm = 16,
      qm = {
        Lost: 0,
        Gone: 1
      },
      zm = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Lm(mm) {
      return mm === zm.WorldgenSeed || mm === zm.Generate
    }
    const Cm = 4,
      Rm = 99,
      Hm = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      mx = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      xx = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      Qx = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      ax = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Xx = 12,
      Ox = 16,
      nx = 4,
      gx = 12,
      Yx = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      vx = 4,
      cx = 8,
      Kx = 8,
      yx = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      ex = {
        Crit: 1,
        HitSelf: 2
      },
      Fx = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      bx = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Vx = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Dx = 12,
      ux = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Px = 67108864;

    function tx(mm) {
      for (const [xm, Qm] of Object.entries(am.I))
        if (Qm === mm) return xm;
      return `Unknown${mm}`
    }

    function Jx(mm) {
      return {
        status: mm[am.gb.Status],
        lastError: mm[am.gb.LastError],
        lastErrorDetail: mm[am.gb.LastErrorDetail],
        errorCount: mm[am.gb.ErrorCount],
        frameIndex: mm[am.gb.FrameIndex],
        tickIndex: mm[am.gb.TickIndex],
        renderPending: mm[am.gb.RenderPending],
        firstView: mm[am.gb.FirstView],
        chunksCancelled: mm[am.gb.ChunksCancelled]
      }
    }
  },
  8522: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      i: () => Xm
    });
    var am = Qm(8528);

    function Xm(mm) {
      return "none" !== mm
    }

    function Om(mm, xm) {
      if (!mm) return "none";
      switch (xm) {
        case am.ib.Drawn:
          return "drawn";
        case am.ib.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function nm(mm) {
      return "drawn" === mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);