export const id = 119;
export const ids = [119, 120];
export const modules = {
  7849: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => cE,
      Bb: () => xE,
      C: () => zE,
      Cc: () => Em,
      E: () => Xm,
      Ec: () => OE,
      Fb: () => wE,
      Fc: () => Om,
      G: () => ME,
      Gb: () => tE,
      H: () => RE,
      I: () => mm,
      J: () => sE,
      Kb: () => dE,
      M: () => iE,
      Nb: () => kE,
      P: () => lE,
      Pb: () => GE,
      Q: () => UE,
      Rb: () => VE,
      T: () => uE,
      Ub: () => vE,
      W: () => pE,
      Yb: () => bE,
      Z: () => QE,
      _: () => pm,
      _b: () => HE,
      ab: () => LE,
      cc: () => gE,
      e: () => JE,
      eb: () => IE,
      ec: () => KE,
      fb: () => CE,
      hb: () => DE,
      hc: () => nE,
      i: () => oE,
      ib: () => SE,
      jc: () => aE,
      k: () => PE,
      lc: () => YE,
      mb: () => qE,
      o: () => eE,
      ob: () => yE,
      oc: () => rE,
      qc: () => ZE,
      r: () => AE,
      sb: () => TE,
      u: () => jE,
      ub: () => WE,
      uc: () => BE,
      w: () => hE,
      wb: () => NE,
      xb: () => FE,
      y: () => um,
      yc: () => fE
    });
    const uE = 38,
      OE = 33.333333333333336,
      pE = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37
      },
      lE = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      UE = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      DE = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      qE = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      CE = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      IE = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      cE = 18,
      LE = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17
      },
      ME = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      eE = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      AE = {
        Low: 0,
        Default: 1,
        High: 2
      },
      PE = 16,
      oE = 262144,
      JE = 524288,
      TE = 8,
      yE = 1,
      bE = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      HE = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      hE = 6,
      jE = 1,
      zE = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      QE = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      SE = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      iE = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      sE = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      RE = 4,
      BE = 4,
      fE = 65535,
      KE = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      gE = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      WE = 88,
      xE = 0,
      NE = 24,
      FE = 48,
      wE = 80,
      GE = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      vE = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      nE = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      VE = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      YE = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      kE = 65535,
      rE = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ZE = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      dE = 2,
      aE = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      tE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Em = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      mm = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Xm = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      um = 8,
      Om = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      pm = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7843: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => uE.G,
      $b: () => uE.hb,
      A: () => hE,
      Ad: () => uE.qc,
      Ae: () => fE,
      Bc: () => oE,
      Be: () => DE,
      Cb: () => uE.Z,
      Cd: () => cE,
      Ce: () => WE,
      D: () => uE.y,
      Dc: () => pm,
      Ed: () => QE,
      Ee: () => Jm,
      Fc: () => uE.ub,
      G: () => em,
      Gb: () => nE,
      Gc: () => uE.wb,
      Gd: () => uE.uc,
      Hc: () => uE.xb,
      Hd: () => uE.yc,
      I: () => iE,
      Ie: () => ME,
      Jb: () => mm,
      Jc: () => uE.Bb,
      Jd: () => uE.Ec,
      L: () => lE,
      Lc: () => uE.Fb,
      Nb: () => dE,
      Nd: () => pE,
      Oc: () => uE.Nb,
      P: () => BE,
      Pd: () => PE,
      Qb: () => uE.$,
      R: () => Am,
      Rc: () => Pm,
      Rd: () => Cm,
      Tb: () => Xm,
      Td: () => FE,
      U: () => aE,
      Ud: () => GE,
      Vc: () => Lm,
      W: () => uE.E,
      Wb: () => Om,
      Wd: () => NE,
      Xb: () => uE.ab,
      Z: () => qE,
      Zc: () => lm,
      _b: () => cm,
      _d: () => VE,
      ab: () => Em,
      ad: () => uE.Pb,
      bb: () => uE.H,
      bc: () => OE.g,
      d: () => uE.e,
      db: () => ZE,
      dc: () => jE,
      de: () => vE,
      eb: () => uE.M,
      ed: () => uE.Rb,
      fe: () => kE,
      g: () => uE.i,
      hc: () => xE,
      hd: () => uE.Ub,
      ib: () => uE.P,
      ie: () => YE,
      j: () => uE.k,
      kc: () => sE,
      kd: () => tE,
      l: () => um,
      lc: () => SE,
      m: () => AE,
      mb: () => uE.Q,
      mc: () => uE.ib,
      md: () => uE.cc,
      me: () => qm,
      n: () => uE.o,
      oc: () => RE,
      oe: () => om,
      pb: () => IE,
      pd: () => uE.ec,
      pe: () => yE,
      qb: () => JE,
      r: () => uE.r,
      re: () => rE,
      s: () => eE,
      sc: () => bE,
      td: () => uE.hc,
      ub: () => uE.T,
      vc: () => Dm,
      vd: () => uE.lc,
      ve: () => gE,
      w: () => Im,
      wb: () => uE.W,
      wc: () => TE,
      x: () => zE,
      xb: () => wE,
      xc: () => Mm,
      xd: () => uE.oc,
      yb: () => Um,
      yc: () => OE.l,
      ye: () => KE,
      zb: () => CE
    });
    var uE = XE(7849),
      OE = XE(4218);
    const pE = Math.round(1e3 / uE.Ec),
      lE = 4,
      UE = 2;

    function DE() {
      return crypto.getRandomValues(new Uint32Array(UE))
    }
    const qE = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      CE = 16,
      IE = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      cE = 3,
      LE = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function ME(EE) {
      return (EE.nametagsHidden ? HE.NametagsHidden : 0) | (EE.crouchToggle ? HE.CrouchToggle : 0) | (EE.bhopDisabled ? HE.BhopDisabled : 0) | (EE.disableBobbing ? HE.DisableBobbing : 0) | (EE.ezTowering ? HE.EzTowering | HE.EzTowerJump : 0) | (EE.ezBridging ? HE.EzBridging : 0) | (EE.showChunkBorders ? HE.ShowChunkBorders : 0) | (EE.touchWalk ? HE.TouchWalk : 0) | (EE.edgeGuard ? HE.EdgeGuard : 0) | (EE.plainOthers ? HE.PlainOthers : 0)
    }
    const eE = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      AE = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      PE = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      oE = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      JE = 5,
      TE = 4294967295;

    function yE(EE) {
      const mE = {
        off: 0,
        lit: LE.CellLight,
        all: LE.CellLight | LE.CellLightUnlit
      } [EE.cellLight];
      return (EE.showFog ? LE.ShowFog : 0) | (EE.lighting ? LE.Lighting : 0) | (EE.chunkFade ? LE.ChunkFade : 0) | mE
    }
    const bE = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      HE = {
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
      hE = {
        Release: 1,
        KeepTouches: 2
      },
      jE = {
        Point: 1,
        Stamped: 2
      },
      zE = {
        Add: 1,
        Clear: 2
      },
      QE = 1,
      SE = 8,
      iE = 16777215,
      sE = 4,
      RE = {
        Resume: 1
      },
      BE = {
        Held: 1
      };

    function fE(EE, mE) {
      return (EE | mE << 8) >>> 0
    }

    function KE(EE) {
      return 255 & EE
    }

    function gE(EE) {
      return EE >>> 8
    }

    function WE(EE) {
      return EE + 3 & -4
    }
    const xE = 16777216,
      NE = 20;
    const FE = 8,
      wE = 8,
      GE = 16777216,
      vE = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      nE = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      VE = 16,
      YE = {
        Lost: 0,
        Gone: 1
      },
      kE = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function rE(EE) {
      return EE === kE.WorldgenSeed || EE === kE.Generate
    }
    const ZE = 4,
      dE = 99,
      aE = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      tE = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Em = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      mm = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Xm = 12,
      um = 16,
      Om = 4,
      pm = 12,
      lm = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Um = 4,
      Dm = 8,
      qm = 8,
      Cm = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Im = {
        Crit: 1,
        HitSelf: 2
      },
      cm = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Lm = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Mm = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      em = 12,
      Am = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Pm = 67108864;

    function om(EE) {
      for (const [mE, XE] of Object.entries(uE.E))
        if (XE === EE) return mE;
      return `Unknown${EE}`
    }

    function Jm(EE) {
      return {
        status: EE[uE.W.Status],
        lastError: EE[uE.W.LastError],
        lastErrorDetail: EE[uE.W.LastErrorDetail],
        errorCount: EE[uE.W.ErrorCount],
        frameIndex: EE[uE.W.FrameIndex],
        tickIndex: EE[uE.W.TickIndex],
        renderPending: EE[uE.W.RenderPending],
        firstView: EE[uE.W.FirstView],
        chunksCancelled: EE[uE.W.ChunksCancelled]
      }
    }
  },
  7839: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      f: () => pE,
      i: () => OE
    });
    var uE = XE(7843);

    function OE(EE) {
      return "none" !== EE
    }

    function pE(EE, mE) {
      if (!EE) return "none";
      switch (mE) {
        case uE.mb.Drawn:
          return "drawn";
        case uE.mb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function lE(EE) {
      return "drawn" === EE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);