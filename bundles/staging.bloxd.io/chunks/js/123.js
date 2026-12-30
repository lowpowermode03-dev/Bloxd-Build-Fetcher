export const id = 123;
export const ids = [123];
export const modules = {
  8576: (DD, ED, aD) => {
    aD.d(ED, {
      $e: () => WE,
      Ad: () => cD.Dc,
      Ae: () => UD,
      B: () => GD,
      Bb: () => cD.lb,
      Be: () => YD,
      C: () => PD,
      Cb: () => iD,
      Cc: () => sE,
      Ce: () => IE,
      Dd: () => cD.Ec,
      Fc: () => WD,
      G: () => cD.x,
      Gb: () => nE,
      Ge: () => bE,
      H: () => jE,
      Hb: () => ID,
      Hd: () => cD.Ic,
      Jc: () => FE,
      Jd: () => cD.Mc,
      Je: () => wD,
      K: () => HD,
      Kc: () => mD.i,
      Ke: () => pD,
      Lb: () => cD.pb,
      Mc: () => eD,
      N: () => TD,
      Nb: () => lD,
      Nd: () => cD.Oc,
      Oe: () => RD,
      Pc: () => TE,
      Pd: () => yD,
      Qb: () => aE,
      R: () => qD,
      Rb: () => ZD,
      Rd: () => tD,
      S: () => VE,
      Se: () => JD,
      Tb: () => cD.sb,
      Tc: () => cD.Vb,
      Td: () => cD.Rc,
      Vb: () => cE,
      Ve: () => BD,
      W: () => OD,
      Wb: () => kE,
      Wc: () => cD.Yb,
      Wd: () => cD.Tc,
      Xc: () => cD._b,
      Xd: () => EE,
      Yb: () => cD.wb,
      Ye: () => nD,
      Z: () => cD.E,
      Zd: () => cD._c,
      _: () => sD,
      _b: () => SE,
      _c: () => cD.bc,
      _e: () => XD,
      af: () => CD,
      b: () => cD.c,
      be: () => kD,
      cb: () => cD.F,
      cc: () => cD.Fb,
      cd: () => cD.ec,
      ce: () => VD,
      db: () => DE,
      dd: () => cD.kc,
      eb: () => cD.J,
      f: () => cD.g,
      gc: () => mD.c,
      gd: () => eE,
      ge: () => uE,
      h: () => cD.i,
      hb: () => gD,
      i: () => cD.j,
      ic: () => ND,
      j: () => mE,
      je: () => xD,
      kc: () => oD,
      kd: () => CE,
      l: () => jD,
      lb: () => cD.Y,
      ld: () => vE,
      mc: () => QD,
      me: () => zD,
      o: () => cD.n,
      pb: () => cD.$,
      pc: () => KD,
      pd: () => cD.mc,
      pe: () => LD,
      qe: () => hD,
      rb: () => cD.db,
      rd: () => cD.pc,
      s: () => cD.o,
      sd: () => cD.sc,
      tc: () => cD.Ib,
      td: () => dD,
      ub: () => uD,
      v: () => FD,
      vc: () => rD,
      wd: () => cD.Bc,
      we: () => fD,
      xb: () => bD,
      y: () => yE,
      zb: () => cD.hb,
      zc: () => MD
    });
    var cD = aD(8578),
      mD = aD(4936);
    const kD = Math.round(1e3 / cD._c),
      TD = 4,
      vD = 2;

    function nD() {
      return crypto.getRandomValues(new Uint32Array(vD))
    }
    const sD = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      ID = 16,
      uD = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      yD = 3,
      SD = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function CD(DD) {
      return (DD.nametagsHidden ? AD.NametagsHidden : 0) | (DD.crouchToggle ? AD.CrouchToggle : 0) | (DD.bhopDisabled ? AD.BhopDisabled : 0) | (DD.disableBobbing ? AD.DisableBobbing : 0) | (DD.ezTowering ? AD.EzTowering | AD.EzTowerJump : 0) | (DD.ezBridging ? AD.EzBridging : 0) | (DD.showChunkBorders ? AD.ShowChunkBorders : 0) | (DD.touchWalk ? AD.TouchWalk : 0) | (DD.edgeGuard ? AD.EdgeGuard : 0) | (DD.plainOthers ? AD.PlainOthers : 0)
    }
    const FD = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      jD = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      VD = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      eD = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      bD = 5,
      WD = 4294967295;

    function wD(DD) {
      const ED = {
        off: 0,
        lit: SD.CellLight,
        all: SD.CellLight | SD.CellLightUnlit
      } [DD.cellLight];
      return (DD.showFog ? SD.ShowFog : 0) | (DD.lighting ? SD.Lighting : 0) | (DD.chunkFade ? SD.ChunkFade : 0) | ED
    }
    const MD = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      AD = {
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
      PD = {
        Release: 1,
        KeepTouches: 2
      },
      ND = {
        Point: 1,
        Stamped: 2
      },
      GD = {
        Add: 1,
        Clear: 2
      },
      tD = 1,
      KD = 8,
      HD = 16777215,
      QD = 4,
      rD = {
        Resume: 1
      },
      qD = {
        Held: 1
      };

    function BD(DD, ED) {
      return (DD | ED << 8) >>> 0
    }

    function JD(DD) {
      return 255 & DD
    }

    function RD(DD) {
      return DD >>> 8
    }

    function XD(DD) {
      return DD + 3 & -4
    }
    const oD = 16777216,
      LD = 20;
    const xD = 8,
      iD = 8,
      zD = 16777216,
      fD = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      lD = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      hD = 16,
      YD = {
        Lost: 0,
        Gone: 1
      },
      UD = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function pD(DD) {
      return DD === UD.WorldgenSeed || DD === UD.Generate
    }
    const gD = 4,
      ZD = 99,
      OD = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      dD = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      DE = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      EE = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      aE = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      cE = 12,
      mE = 16,
      kE = 4,
      TE = 12,
      vE = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      nE = 4,
      sE = 8,
      IE = 8,
      uE = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      yE = {
        Crit: 1,
        HitSelf: 2
      },
      SE = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      CE = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      FE = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      jE = 12,
      VE = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      eE = 67108864;

    function bE(DD) {
      for (const [ED, aD] of Object.entries(cD.E))
        if (aD === DD) return ED;
      return `Unknown${DD}`
    }

    function WE(DD) {
      return {
        status: DD[cD.lb.Status],
        lastError: DD[cD.lb.LastError],
        lastErrorDetail: DD[cD.lb.LastErrorDetail],
        errorCount: DD[cD.lb.ErrorCount],
        frameIndex: DD[cD.lb.FrameIndex],
        tickIndex: DD[cD.lb.TickIndex],
        renderPending: DD[cD.lb.RenderPending],
        firstView: DD[cD.lb.FirstView],
        chunksCancelled: DD[cD.lb.ChunksCancelled]
      }
    }
  },
  8568: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      f: () => kD,
      g: () => mD
    });
    var cD = aD(8576);

    function mD(DD) {
      return "none" !== DD
    }

    function kD(DD, ED) {
      if (!DD) return "none";
      switch (ED) {
        case cD.rb.Drawn:
          return "drawn";
        case cD.rb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function TD(DD) {
      return "drawn" === DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);