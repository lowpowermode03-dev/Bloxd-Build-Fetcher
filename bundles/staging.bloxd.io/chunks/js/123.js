export const id = 123;
export const ids = [123];
export const modules = {
  8576: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Bm,
      B: () => Im,
      Bb: () => Lm,
      Cb: () => Xm,
      Cc: () => em,
      E: () => nm,
      Ec: () => Sm,
      Fb: () => cm,
      Gc: () => DH,
      I: () => PH,
      Ib: () => ym,
      Jb: () => Vm,
      Jc: () => xm,
      K: () => km,
      M: () => Tm,
      Nb: () => Wm,
      Nc: () => FH,
      Pb: () => Em,
      Q: () => BH,
      Sb: () => Om,
      T: () => lm,
      V: () => um,
      Wb: () => AH,
      X: () => Jm,
      Z: () => Dm,
      Zb: () => dH,
      _b: () => mH,
      b: () => qm,
      cb: () => dm,
      cc: () => fm,
      d: () => Qm,
      dc: () => Ym,
      e: () => Mm,
      eb: () => Am,
      ec: () => Gm,
      fc: () => tm,
      gc: () => jm,
      i: () => Km,
      ib: () => om,
      k: () => sm,
      kc: () => gm,
      l: () => pm,
      lb: () => hH,
      nc: () => rm,
      o: () => Rm,
      ob: () => bm,
      oc: () => wm,
      qb: () => am,
      rc: () => xH,
      s: () => Cm,
      sb: () => hm,
      tc: () => im,
      v: () => Zm,
      vb: () => Fm,
      wb: () => Pm,
      wc: () => HH,
      x: () => LH,
      xb: () => zm,
      z: () => Nm,
      zc: () => UH
    });
    const dm = 42,
      xm = 33.333333333333336,
      Am = {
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
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      Dm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Bm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Pm = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Lm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Fm = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      hm = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      bm = 22,
      am = {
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
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      km = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Rm = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      lm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Im = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Nm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      sm = {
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
      pm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Mm = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Km = 16,
      Qm = 524288,
      qm = 1048576,
      cm = 8,
      Xm = 1,
      tm = {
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
      jm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Zm = 6,
      Cm = 1,
      nm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      om = {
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
      zm = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Jm = {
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
      um = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Tm = 4,
      em = 4,
      Sm = 65535,
      rm = {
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
      gm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ym = 88,
      Em = 0,
      Vm = 24,
      Wm = 48,
      Om = 80,
      fm = {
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
      Gm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      wm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ym = {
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
      im = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mH = 65535,
      HH = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      UH = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      dH = 2,
      xH = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      AH = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      DH = {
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
      BH = {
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
      PH = {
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
      LH = 8,
      FH = {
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
      hH = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39933: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      e: () => Fm,
      g: () => Dm
    });
    var dm = Um(92),
      xm = Um(812),
      Am = Um(6637);

    function Dm(mm, Hm, Um) {
      if ("webgpu" === mm) return Um ? ((0, dm.seedGpuVendor)(Um), {
        vendor: Um,
        renderer: ""
      }) : null;
      try {
        const Um = hm(mm, Hm);
        "webgl" === mm && Um && (0, xm.D)(Um);
        const Dm = null === Um || void 0 === Um ? void 0 : Um.getExtension("WEBGL_debug_renderer_info");
        if (Um && Dm) {
          const mm = String(Um.getParameter(Dm.UNMASKED_VENDOR_WEBGL)),
            Hm = String(Um.getParameter(Dm.UNMASKED_RENDERER_WEBGL));
          return (0, dm.seedGpuVendor)(mm), (0, xm.I)(mm, Hm), (0, Am.p)(Hm), {
            vendor: mm,
            renderer: Hm
          }
        }
        Um && (0, xm.I)(String(Um.getParameter(Um.VENDOR)), String(Um.getParameter(Um.RENDERER)))
      } catch {}
      return (0, Am.y)(), null
    }
    const Bm = !0;
    let Pm = !1;

    function Lm(mm) {
      const Hm = [];
      try {
        const Um = hm("webgl", mm);
        if (Um) {
          const mm = Um.getExtension("WEBGL_debug_renderer_info"),
            dm = [Um.VENDOR, Um.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
          Hm.push(...dm.map((mm => String(Um.getParameter(mm)))))
        }
      } catch {}
      const Um = Hm.join(" ");
      Pm = Bm && /PowerVR|Imagination/.test(Um) && Um.includes("ANGLE"), Pm && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Fm() {
      return Pm
    }

    function hm(mm, Hm) {
      return "transferControlToOffscreen" in Hm ? "webgl" === mm ? Hm.getContext("webgl2") : Hm.getContext("webgl") : Hm.getContext("webgl2")
    }
  },
  39948: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => bm,
      j: () => hm
    });
    var dm = Um(936),
      xm = Um(6497),
      Am = Um(92),
      Dm = Um(809),
      Bm = Um(1031);
    const Pm = new Set;

    function Lm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pm;
      if (Bm.g) return;
      const Hm = (0, Am.pageOperatingSystem)();
      if ("android" !== Hm && "windows" !== Hm) return;
      if ("windows" === Hm) {
        if ((0, Bm.c)("webgl_default")) return;
        return mm => "qualcomm" === (0, Am.normaliseGpuVendor)((0, Dm.c)(mm).vendor)
      }
      const Um = (0, dm.t)();
      return null !== Um && mm.has(Um) ? mm => (0, dm.q)((0, Dm.c)(mm).vendor, Um) : "compat" === (0, xm.e)() ? function(mm) {
        if (null !== mm && xm.c.has(mm)) return;
        return Hm => {
          const {
            vendor: Um,
            architecture: Bm
          } = (0, Dm.c)(Hm);
          return null !== mm ? function(mm, Hm) {
            return (0, dm.q)(mm, Hm) || (0, dm.i)(mm, "") === Hm
          }(Um, mm) : !Fm.has((0, Am.normaliseGpuVendor)(Um)) && !xm.c.has((0, dm.i)(Um, Bm))
        }
      }(Um) : void 0
    }
    const Fm = new Set(["arm", "powervr"]);

    function hm(mm, Hm) {
      return "override" === mm ? () => !0 : Hm()
    }
    async function bm() {
      try {
        const mm = Lm(),
          Hm = navigator.gpu;
        if (void 0 === mm || void 0 === Hm) return !1;
        const Um = await (0, Dm.n)(Hm, {
          seed: !1,
          compatibility: mm
        });
        return "string" !== typeof Um && Um.compatibility && !(0, Dm.i)(Um.adapter)
      } catch (mm) {
        return console.error("WebGPU compatibility-mode adapter request failed.", mm), !1
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);