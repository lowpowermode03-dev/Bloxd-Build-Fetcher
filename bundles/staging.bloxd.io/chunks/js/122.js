export const id = 122;
export const ids = [122];
export const modules = {
  8570: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => IH,
      Ab: () => Fm,
      Bc: () => xm.l,
      Bd: () => bm,
      C: () => Zm,
      Cc: () => Nm,
      Ce: () => Gm,
      Db: () => dm.ib,
      E: () => Dm,
      Ec: () => BH,
      Ee: () => um,
      F: () => om,
      Fb: () => Vm,
      Fd: () => tm,
      Hb: () => dH,
      Hd: () => dm.Cc,
      I: () => NH,
      Ib: () => Ym,
      Ic: () => dm.Ib,
      Ie: () => Jm,
      Jd: () => dm.Ec,
      Kd: () => UH,
      Lc: () => dm.Jb,
      M: () => im,
      Mb: () => dm.ob,
      Me: () => zm,
      Nb: () => xH,
      Nd: () => dm.Jc,
      Ne: () => Pm,
      Pb: () => DH,
      Pc: () => dm.Nb,
      Pe: () => Tm,
      Q: () => dm.I,
      Qb: () => dm.qb,
      Qc: () => dm.Pb,
      Rd: () => Am,
      Re: () => MH,
      Se: () => km,
      T: () => Lm,
      Td: () => Im,
      Ub: () => kH,
      Uc: () => dm.Sb,
      Ud: () => bH,
      Vb: () => dm.wb,
      W: () => dm.K,
      Yc: () => dm._b,
      Yd: () => rm,
      Z: () => HH,
      Zb: () => xm.g,
      _: () => dm.M,
      ad: () => sH,
      ae: () => ym,
      b: () => dm.b,
      bc: () => cm,
      bd: () => RH,
      c: () => dm.d,
      cb: () => wm,
      cd: () => PH,
      dd: () => dm.cc,
      de: () => Sm,
      ed: () => dm.dc,
      fc: () => em,
      fd: () => dm.ec,
      g: () => dm.e,
      gb: () => dm.X,
      ge: () => Wm,
      h: () => dm.i,
      ib: () => dm.Z,
      id: () => mH,
      jc: () => Cm,
      k: () => AH,
      kb: () => dm.$,
      kc: () => jm,
      ke: () => Em,
      md: () => dm.kc,
      me: () => fm,
      nb: () => hm,
      o: () => lm,
      oc: () => dm.xb,
      od: () => dm.nc,
      oe: () => Om,
      pb: () => sm,
      q: () => dm.k,
      qd: () => dm.oc,
      r: () => dm.l,
      rc: () => nm,
      sc: () => Km,
      sd: () => dm.tc,
      se: () => hH,
      t: () => Rm,
      tb: () => dm.cb,
      ub: () => dm.eb,
      v: () => aH,
      vb: () => gm,
      vc: () => FH,
      vd: () => dm.wc,
      w: () => Xm,
      wc: () => pm,
      we: () => pH,
      x: () => qm,
      xc: () => lH,
      y: () => dm.x,
      yb: () => LH,
      yd: () => dm.zc,
      ye: () => Mm
    });
    var dm = Um(8576),
      xm = Um(4938);
    const Am = Math.round(1e3 / dm.Jc),
      Dm = 4,
      Bm = 2;

    function Pm() {
      return crypto.getRandomValues(new Uint32Array(Bm))
    }
    const Lm = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Fm = 16,
      hm = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      bm = 3,
      am = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function km(mm) {
      return (mm.nametagsHidden ? Qm.NametagsHidden : 0) | (mm.crouchToggle ? Qm.CrouchToggle : 0) | (mm.bhopDisabled ? Qm.BhopDisabled : 0) | (mm.disableBobbing ? Qm.DisableBobbing : 0) | (mm.ezTowering ? Qm.EzTowering | Qm.EzTowerJump : 0) | (mm.ezBridging ? Qm.EzBridging : 0) | (mm.showChunkBorders ? Qm.ShowChunkBorders : 0) | (mm.touchWalk ? Qm.TouchWalk : 0) | (mm.edgeGuard ? Qm.EdgeGuard : 0) | (mm.plainOthers ? Qm.PlainOthers : 0)
    }
    const Rm = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      lm = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Im = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Nm = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      sm = 5,
      pm = 4294967295;

    function Mm(mm) {
      const Hm = {
        off: 0,
        lit: am.CellLight,
        all: am.CellLight | am.CellLightUnlit
      } [mm.cellLight];
      return (mm.showFog ? am.ShowFog : 0) | (mm.lighting ? am.Lighting : 0) | (mm.chunkFade ? am.ChunkFade : 0) | Hm
    }
    const Km = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Qm = {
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
      qm = {
        Release: 1,
        KeepTouches: 2
      },
      cm = {
        Point: 1,
        Stamped: 2
      },
      Xm = {
        Add: 1,
        Clear: 2
      },
      tm = 1,
      jm = 8,
      Zm = 16777215,
      Cm = 4,
      nm = {
        Resume: 1
      },
      om = {
        Held: 1
      };

    function zm(mm, Hm) {
      return (mm | Hm << 8) >>> 0
    }

    function Jm(mm) {
      return 255 & mm
    }

    function um(mm) {
      return mm >>> 8
    }

    function Tm(mm) {
      return mm + 3 & -4
    }
    const em = 16777216,
      Sm = 20;
    const rm = 8,
      gm = 8,
      ym = 16777216,
      Em = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Vm = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Wm = 16,
      Om = {
        Lost: 0,
        Gone: 1
      },
      fm = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Gm(mm) {
      return mm === fm.WorldgenSeed || mm === fm.Generate
    }
    const wm = 4,
      Ym = 99,
      im = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      mH = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      HH = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      UH = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      dH = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      xH = 12,
      AH = 16,
      DH = 4,
      BH = 12,
      PH = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      LH = 4,
      FH = 8,
      hH = 8,
      bH = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      aH = {
        Crit: 1,
        HitSelf: 2
      },
      kH = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      RH = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      lH = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      IH = 12,
      NH = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      sH = 67108864;

    function pH(mm) {
      for (const [Hm, Um] of Object.entries(dm.I))
        if (Um === mm) return Hm;
      return `Unknown${mm}`
    }

    function MH(mm) {
      return {
        status: mm[dm.eb.Status],
        lastError: mm[dm.eb.LastError],
        lastErrorDetail: mm[dm.eb.LastErrorDetail],
        errorCount: mm[dm.eb.ErrorCount],
        frameIndex: mm[dm.eb.FrameIndex],
        tickIndex: mm[dm.eb.TickIndex],
        renderPending: mm[dm.eb.RenderPending],
        firstView: mm[dm.eb.FirstView],
        chunksCancelled: mm[dm.eb.ChunksCancelled]
      }
    }
  },
  8564: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Am,
      i: () => xm
    });
    var dm = Um(8570);

    function xm(mm) {
      return "none" !== mm
    }

    function Am(mm, Hm) {
      if (!mm) return "none";
      switch (Hm) {
        case dm.kb.Drawn:
          return "drawn";
        case dm.kb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Dm(mm) {
      return "drawn" === mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);