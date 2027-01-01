export const id = 125;
export const ids = [125];
export const modules = {
  8710: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => kF,
      Ab: () => mC,
      B: () => fC,
      Bb: () => lC,
      Bc: () => FF,
      C: () => JC,
      Db: () => eC,
      Dc: () => hC,
      F: () => EC,
      Fc: () => TC,
      G: () => yF,
      Gc: () => cF,
      H: () => NC,
      Hb: () => LC,
      I: () => dC,
      Ic: () => wC,
      J: () => gF,
      Jb: () => sC,
      Kb: () => wF,
      Lc: () => GF,
      N: () => tC,
      Ob: () => zF,
      P: () => qC,
      Pb: () => oC,
      Sb: () => jC,
      T: () => uC,
      Wb: () => rC,
      X: () => gC,
      Xb: () => KC,
      Y: () => yC,
      Z: () => IC,
      Zb: () => OC,
      ac: () => bC,
      bb: () => cC,
      e: () => aC,
      eb: () => QC,
      ec: () => XC,
      f: () => VC,
      i: () => PC,
      ib: () => vF,
      ic: () => BC,
      jb: () => nC,
      l: () => WC,
      lb: () => MC,
      m: () => UC,
      mc: () => YC,
      nb: () => pC,
      ob: () => vC,
      pb: () => kC,
      q: () => SC,
      qb: () => DC,
      qc: () => IF,
      s: () => iC,
      ub: () => GC,
      uc: () => AC,
      w: () => ZC,
      wb: () => RC,
      x: () => xC,
      xb: () => HC,
      xc: () => CF
    });
    const IC = 42,
      wC = 33.333333333333336,
      cC = {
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
      gC = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      yC = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kC = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      GC = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      vC = {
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
      pC = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      nC = 22,
      MC = {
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
      NC = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      iC = {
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
      tC = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      JC = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      fC = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      UC = {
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
      SC = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      PC = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      WC = 16,
      VC = 524288,
      aC = 1048576,
      HC = 8,
      RC = 1,
      OC = {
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
      bC = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      xC = 6,
      ZC = 1,
      EC = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      QC = {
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
      DC = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      uC = {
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
      qC = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      dC = 4,
      hC = 4,
      TC = 65535,
      BC = {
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
      XC = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      mC = 88,
      LC = 0,
      lC = 24,
      eC = 48,
      sC = 80,
      jC = {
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
      KC = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      YC = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      rC = {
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
      AC = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      oC = 65535,
      CF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      FF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      zF = 2,
      IF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      cF = {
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
      gF = {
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
      yF = {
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
      kF = 8,
      GF = {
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
      vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44691: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => iC,
      e: () => PC,
      h: () => SC,
      i: () => JC
    });
    var IC = zC(37),
      wC = zC(44695),
      cC = zC(42653),
      gC = zC(44700),
      yC = zC(44684),
      kC = zC(44704),
      GC = zC(44725);

    function vC(CC) {
      var FC, zC;
      const IC = (0, cC.h)();
      return IC ? null === (FC = (0, wC.c)(IC.api, CC[0], CC[1], CC[2])) || void 0 === FC || null === (zC = FC.persisted) || void 0 === zC ? void 0 : zC.shared : void 0
    }

    function pC(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }
    const nC = new Map;
    let MC = null,
      NC = 0;

    function iC() {
      return NC
    }

    function tC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vC(CC);
      const IC = pC(CC),
        wC = nC.get(IC);
      return wC ? wC.lastOpened < (null !== (FC = null === zC || void 0 === zC ? void 0 : zC.passkeyLastUpdated) && void 0 !== FC ? FC : 0) ? (nC.delete(IC), null) : [...wC.zy] : null
    }

    function JC(CC) {
      const FC = null !== MC && MC.key === pC(CC.pos) ? MC.type : null;
      if (null === FC) return CC;
      let zC = null;
      if ("Iron" === FC) {
        const {
          cachedPasskey: FC,
          ...IC
        } = fC(CC.pos);
        zC = {
          zy: null !== FC && void 0 !== FC ? FC : [0, 0, 0, 0],
          ...IC
        }
      }
      return {
        ...CC,
        type: FC,
        ironChest: zC
      }
    }

    function fC(CC) {
      const FC = vC(CC),
        zC = null === FC || void 0 === FC ? void 0 : FC.ownerDbId,
        IC = tC(CC, FC);
      return void 0 === zC ? {
        cachedPasskey: IC
      } : {
        ownerDbId: zC,
        cachedPasskey: IC
      }
    }

    function UC(CC) {
      return {
        pos: CC,
        ...fC(CC)
      }
    }(0, GC.j)(gC.e, (CC => {
      const FC = (0, kC.g)(gC.e, CC);
      if (!(0, kC.c)(FC) || FC.Ug) return;
      if (NC++, !FC.Ng || null === FC.Jg) return void(MC = null);
      const zC = pC(FC.Jg);
      MC = {
        key: zC,
        type: FC.tg
      }, null !== FC.fg && nC.set(zC, {
        zy: [...FC.fg],
        lastOpened: Date.now()
      })
    })), (0, GC.e)((() => {
      nC.clear(), MC = null, NC++
    })), (0, GC.g)((() => {
      IC.k.sp("gameConnectionResumed"), null !== MC && (MC = null, NC++, IC.k.sp("chestToggleFromServer", !1, !0))
    }));
    const SC = {
        boardEditRequested: {
          watch: CC => (0, IC.o)("EditBoard", (FC => {
            let {
              pos: zC
            } = FC;
            if (null === zC) return void CC(null);
            const IC = (0, cC.h)(),
              wC = (0, cC.n)();
            IC && wC && CC(wC.readBoardToEdit(IC.api, IC.chunks, zC))
          }))
        },
        ironChestOpenRequested: {
          watch: CC => (0, IC.o)("OpenIronChest", (FC => {
            let {
              pos: zC
            } = FC;
            CC(UC(zC))
          }))
        }
      },
      PC = {
        writeOnBoard(CC) {
          var FC;
          let {
            pos: zC,
            text: IC,
            GG: wC,
            textSize: gC
          } = CC;
          null === (FC = (0, cC.h)()) || void 0 === FC || FC.send(yC.d.UpdateBoard, (0, yC.cb)({
            yG: zC,
            kG: IC,
            GG: wC,
            vG: gC
          }))
        },
        writeBook(CC) {
          var FC;
          let {
            pages: zC,
            title: IC,
            published: wC
          } = CC;
          null === (FC = (0, cC.h)()) || void 0 === FC || FC.send(yC.d.UpdateBook, (0, yC.eb)({
            py: zC,
            ny: IC,
            My: wC
          }))
        },
        writeNameTag(CC) {
          var FC;
          null === (FC = (0, cC.h)()) || void 0 === FC || FC.send(yC.d.UpdateNameTag, CC)
        },
        setCustomLobbyBlock(CC) {
          let {
            pos: FC,
            blockName: zC
          } = CC;
          const IC = (0, cC.n)(),
            wC = (0, cC.h)();
          IC && wC && wC.send(yC.d.SetCustomLobbyBlock, (0, yC.P)({
            Vy: IC.blockIdOf(zC),
            Wy: FC
          }))
        }
      }
  },
  44733: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => gC,
      j: () => vC
    });
    var IC = zC(44675),
      wC = zC(8695),
      cC = zC(42653);

    function gC() {
      var CC;
      const FC = null === (CC = (0, cC.h)()) || void 0 === CC ? void 0 : CC.api.localId;
      return void 0 === FC || FC === IC.qd ? null : String(FC)
    }
    const yC = new Set;
    let kC = null;

    function GC() {
      const CC = (0, cC.h)();
      if (null === CC) return;
      let FC = null;
      for (const IC of yC) try {
        IC.follow(CC)
      } catch (zC) {
        FC ??= {
          error: zC
        }
      }
      if (null !== FC) throw FC.error
    }

    function vC(CC) {
      let FC = null,
        zC = null,
        IC = !1;
      const gC = {
        follow(wC) {
          if (IC || wC === FC) return;
          const cC = zC;
          if (FC = wC, zC = null, null === cC || void 0 === cC || cC(), IC) return;
          const gC = CC(wC);
          IC ? gC() : zC = gC
        }
      };
      yC.add(gC), kC ??= (0, wC.t)(GC);
      const vC = () => {
          var CC;
          (IC = !0, yC.delete(gC), 0 === yC.size) && (null === (CC = kC) || void 0 === CC || CC(), kC = null);
          const wC = zC;
          FC = null, zC = null, null === wC || void 0 === wC || wC()
        },
        pC = (0, cC.h)();
      if (null !== pC) try {
        gC.follow(pC)
      } catch (nC) {
        throw vC(), nC
      }
      return vC
    }

    function pC(CC, FC, zC) {
      return {
        current: () => {
          const zC = (0, cC.h)();
          return null === zC ? FC : CC(zC)()
        },
        watch: FC => vC((IC => {
          const wC = CC(IC);
          let cC = wC();
          return FC(cC), zC((() => {
            const CC = wC();
            CC !== cC && (cC = CC, FC(CC))
          }))
        }))
      }
    }
  },
  44730: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC
    });
    var IC = zC(42653),
      wC = zC(44733),
      cC = zC(44737);

    function gC() {
      var CC, FC;
      return null !== (CC = null === (FC = (0, IC.h)()) || void 0 === FC ? void 0 : FC.itemBridgeSources) && void 0 !== CC ? CC : cC.e
    }

    function yC(CC) {
      return {
        current: () => gC().states[CC].current(),
        watch: FC => (0, wC.j)((zC => {
          const IC = zC.itemBridgeSources.states[CC];
          return FC(IC.current()), IC.watch(FC)
        }))
      }
    }

    function kC(CC) {
      return {
        watch: FC => (0, wC.j)((zC => zC.itemBridgeSources.events[CC].watch(FC)))
      }
    }
    const GC = {
      states: {
        inventory: yC("inventory"),
        hotbar: yC("hotbar"),
        crafting: yC("crafting"),
        heldItemAim: yC("heldItemAim")
      },
      events: {
        hotbarSlotRequested: kC("hotbarSlotRequested"),
        hotbarScrolled: kC("hotbarScrolled"),
        numberKeyPressed: kC("numberKeyPressed"),
        inventoryDropRequested: kC("inventoryDropRequested"),
        chestToggled: kC("chestToggled"),
        chestRefreshed: kC("chestRefreshed"),
        inventorySynced: kC("inventorySynced"),
        enchantingTableOpened: kC("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: CC => gC().commands.selectHotbarSlot(CC),
        removeInventoryItem: CC => gC().commands.removeInventoryItem(CC),
        swapInventorySlots: CC => gC().commands.swapInventorySlots(CC),
        moveInventoryItem: CC => gC().commands.moveInventoryItem(CC),
        quickMoveInventoryItem: CC => gC().commands.quickMoveInventoryItem(CC),
        closeChest: CC => gC().commands.closeChest(CC),
        focusCrafting: CC => gC().commands.focusCrafting(CC),
        craftRecipe: CC => gC().commands.craftRecipe(CC),
        salvageItem: CC => gC().commands.salvageItem(CC),
        enchantItem: CC => gC().commands.enchantItem(CC)
      },
      queries: {
        enchantingOffer: CC => gC().queries.enchantingOffer(CC)
      }
    }
  },
  44679: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => HC,
      f: () => aC,
      g: () => RC,
      k: () => VC,
      n: () => PC
    });
    var IC = zC(44749),
      wC = zC(810),
      cC = zC(2778),
      gC = zC(2794),
      yC = zC(7106),
      kC = zC(43206),
      GC = zC(1817),
      vC = zC(42653),
      pC = zC(8506),
      nC = zC(5071),
      MC = zC(44684),
      NC = zC(44691),
      iC = zC(44730);
    let tC = null;

    function JC(CC) {
      const FC = new Map,
        zC = zC => {
          if ("string" !== typeof zC) return;
          let IC = FC.get(zC);
          return void 0 === IC && (IC = CC(zC), void 0 !== IC && FC.set(zC, IC)), IC
        };
      return new Proxy({}, {
        get: (CC, FC) => zC(FC),
        has: (CC, FC) => void 0 !== zC(FC)
      })
    }

    function fC(CC) {
      const FC = (0, yC.e)(CC);
      return void 0 !== FC && (0, yC.h)(FC) === CC
    }

    function UC(CC) {
      var FC;
      const zC = null === (FC = (0, vC.h)()) || void 0 === FC ? void 0 : FC.tables;
      if (void 0 === zC || !fC(CC)) return;
      const IC = {
          displayName: zC.getDisplayName(CC)
        },
        wC = zC.getItemStat(CC, "description");
      void 0 !== wC && null !== wC && (IC.description = wC);
      const {
        rootName: cC
      } = zC.getMetaInfo(CC);
      cC !== CC && (IC.rootName = cC);
      const gC = zC.getItemStat(CC, "armourReduction");
      return void 0 !== gC && null !== gC && (IC.armourReduction = gC), IC
    }(0, vC.q)((CC => {
      tC = CC
    }));
    const SC = (0, gC.h)("DisplayName", "Description");

    function PC() {
      return Boolean(cC.d.get("useInventory") && cC.d.get("useFullInventory"))
    }
    let WC = null;
    const VC = {
        inventory: function() {
          const CC = iC.e.states.inventory;
          let FC = null;
          const zC = CC => {
            var zC;
            return null === CC.chest ? CC : ((null === (zC = FC) || void 0 === zC ? void 0 : zC.from) === CC && FC.chestVersion === (0, NC.c)() || (FC = {
              from: CC,
              chestVersion: (0, NC.c)(),
              view: {
                ...CC,
                chest: (0, NC.i)(CC.chest)
              }
            }), FC.view)
          };
          return {
            current: () => zC(CC.current()),
            watch: FC => CC.watch((CC => {
              FC(zC(CC))
            }))
          }
        }(),
        crafting: iC.e.states.crafting,
        stationItems: {
          current() {
            var CC;
            return (null === (CC = WC) || void 0 === CC ? void 0 : CC.namesVersion) !== (0, yC.i)() && (WC = {
              namesVersion: (0, yC.i)(),
              items: {
                enchantable: JC((CC => {
                  const FC = (0, yC.e)(CC);
                  return void 0 !== FC && null !== tC && tC.enchantmentPerksOf(FC).length > 0 || void 0
                })),
                salvageable: JC((CC => !(!fC(CC) || null === (0, kC.e)(CC)) || void 0))
              }
            }), WC.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let CC = null;
          const FC = () => {
            var FC;
            return (null === (FC = CC) || void 0 === FC ? void 0 : FC.namesVersion) !== (0, yC.i)() && (CC = {
              namesVersion: (0, yC.i)(),
              infos: JC(UC)
            }), CC.infos
          };
          return {
            current: FC,
            watch: zC => (0, gC.o)((IC => {
              IC.some(SC) && (CC = null, zC(FC()))
            }))
          }
        }(),
        creativeVisibility: (0, gC.m)((function() {
          const CC = {};
          for (const wC of null !== (FC = null === (zC = tC) || void 0 === zC ? void 0 : zC.creativeItemIds()) && void 0 !== FC ? FC : []) {
            var FC, zC, gC, kC;
            const GC = (0, yC.h)(wC);
            if (void 0 === GC) continue;
            const vC = null !== (gC = cC.d.get((0, IC.d)(GC, "showInCreativeInven"))) && void 0 !== gC ? gC : null === (kC = tC) || void 0 === kC ? void 0 : kC.showInCreativeInvenOf(wC);
            "boolean" === typeof vC && (CC[GC] = vC)
          }
          return {
            publicLobby: (0, wC.A)((0, GC.b)().lobbyName),
            shownInGame: CC
          }
        }), ["connectedGameChanged"], (0, gC.h)("ShowInCreativeInven")),
        fullInventory: (0, gC.m)(PC, [], (0, gC.i)("useInventory", "useFullInventory"))
      },
      aC = {
        inventoryDropRequested: iC.e.events.inventoryDropRequested,
        chestToggled: iC.e.events.chestToggled,
        chestRefreshed: iC.e.events.chestRefreshed,
        inventorySynced: iC.e.events.inventorySynced,
        enchantingTableOpened: iC.e.events.enchantingTableOpened
      },
      HC = {
        removeInventoryItem: iC.e.commands.removeInventoryItem,
        swapInventorySlots: iC.e.commands.swapInventorySlots,
        moveInventoryItem: iC.e.commands.moveInventoryItem,
        quickMoveInventoryItem: iC.e.commands.quickMoveInventoryItem,
        closeChest: iC.e.commands.closeChest,
        setInventoryOpen(CC) {
          (0, pC.g)(nC.z.InventoryOpen, CC ? nC.z.InventoryOpen : 0)
        },
        focusCrafting: iC.e.commands.focusCrafting,
        craftRecipe: iC.e.commands.craftRecipe,
        salvageItem: iC.e.commands.salvageItem,
        enchantItem: iC.e.commands.enchantItem,
        changeIronChestPasskey(CC) {
          var FC;
          let {
            pos: zC,
            zy: IC
          } = CC;
          null === (FC = (0, vC.h)()) || void 0 === FC || FC.send(MC.d.ChangeIronChestPasskey, (0, MC.m)({
            Jg: zC,
            zy: IC
          }))
        },
        openIronChest(CC) {
          var FC;
          let {
            pos: zC,
            zy: IC
          } = CC;
          null === (FC = (0, vC.h)()) || void 0 === FC || FC.send(MC.d.OpenIronChest, (0, MC.J)({
            Jg: zC,
            zy: IC
          }))
        }
      },
      RC = {
        enchantingOffer: iC.e.queries.enchantingOffer
      }
  },
  44695: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => kC,
      f: () => yC
    });
    var IC = zC(1631),
      wC = zC(44675);
    const cC = new TextDecoder,
      gC = new TextEncoder;

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const gC = CC.queries.entityName(FC);
      if (gC === wC.Yc) return;
      const yC = CC.memoryData(CC.scratch(), 4 + gC, 4, "entity_name's answer");
      if (!yC) return;
      const kC = yC.getUint32(0, !0),
        GC = cC.decode(new Uint8Array(yC.buffer, yC.byteOffset + 4, gC));
      return (0, IC.d)(GC, zC, kC === wC.ke ? null : kC)
    }

    function kC(CC, FC, zC) {
      const IC = gC.encode(zC);
      if (IC.length > wC.Hb) return !1;
      const cC = CC.memoryView(Uint8Array, CC.scratch(), IC.length, "has_effect's name");
      return !!cC && (cC.set(IC), 1 === CC.queries.hasEffect(FC, IC.length))
    }

    function GC(CC, FC, zC, IC) {
      const gC = CC.queries.blockData(FC, zC, IC);
      if (gC === wC.Yc) return;
      const yC = CC.memoryView(Uint8Array, CC.scratch(), gC, "block_data's answer");
      return yC ? JSON.parse(cC.decode(yC)) : void 0
    }
  },
  42602: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => vC,
      i: () => gC,
      k: () => wC,
      m: () => yC,
      p: () => GC
    });
    class IC extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function wC(CC) {
      return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
    }
    const cC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function gC(CC) {
      var FC;
      return CC instanceof WebAssembly.RuntimeError || CC instanceof IC || wC(CC) && cC.test(null !== (FC = CC.stack) && void 0 !== FC ? FC : "")
    }

    function yC(CC, FC) {
      if (gC(CC)) throw CC;
      console.error(FC, CC)
    }

    function kC(CC, FC, zC, wC, cC) {
      if (FC % wC !== 0 || FC + zC > CC.byteLength) throw new IC(`${cC}: ${zC} bytes at ${FC}, ${wC}-aligned, outside ${CC.byteLength} bytes of memory`)
    }

    function GC(CC, FC, zC, IC, wC) {
      return 0 === zC ? null : (kC(FC, zC, IC * CC.BYTES_PER_ELEMENT, CC.BYTES_PER_ELEMENT, wC), new CC(FC, zC, IC))
    }

    function vC(CC, FC, zC, IC, wC) {
      return 0 === FC ? null : (kC(CC, FC, zC, IC, wC), new DataView(CC, FC, zC))
    }
  },
  42653: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      g: () => JC,
      h: () => iC,
      k: () => tC,
      l: () => nC,
      m: () => MC,
      n: () => vC,
      q: () => pC,
      r: () => NC
    });
    class IC extends Error {
      constructor(CC) {
        super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
          cause: CC
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
      }
    }
    let wC = null,
      cC = null,
      gC = null;
    const yC = [];
    let kC = null;

    function GC(CC, FC) {
      try {
        CC(FC)
      } catch (zC) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", zC)
      }
    }

    function vC() {
      return kC
    }

    function pC(CC) {
      null === kC ? yC.push(CC) : GC(CC, kC)
    }

    function nC(CC) {
      return wC ??= Promise.all([zC.e(103), zC.e(102), zC.e(140), zC.e(230), zC.e(107), zC.e(268), zC.e(311), zC.e(166), zC.e(294), zC.e(137), zC.e(315), zC.e(293), zC.e(351), zC.e(352), zC.e(113), zC.e(114), zC.e(170), zC.e(272), zC.e(60), zC.e(128), zC.e(353), zC.e(339), zC.e(325), zC.e(310), zC.e(193), zC.e(82)]).then((() => zC(46013))).then((FC => {
        FC.loadAudio(CC), kC = FC;
        for (const CC of yC.splice(0)) GC(CC, FC);
        return FC
      })).catch((CC => {
        throw wC = null, CC
      })), wC
    }
    async function MC(CC, FC) {
      try {
        const zC = await nC(CC);
        await zC.loadClientGame(FC)
      } catch (zC) {
        throw new IC(zC)
      }
    }

    function NC(CC, FC) {
      cC = {
        running: CC,
        shell: FC
      }
    }

    function iC() {
      return gC
    }
    async function tC(CC) {
      const FC = cC;
      if ((null === FC || void 0 === FC ? void 0 : FC.running) !== CC) throw new Error("the core's session has ended");
      const zC = await nC(FC.shell.audio).catch((CC => {
        throw new IC(CC)
      }));
      if (null !== gC) return gC;
      if (cC !== FC || CC.isStopped) throw new Error("the core stopped while the game code loaded");
      if (gC = zC.startGameHost(CC, FC.shell), null === gC) throw new Error("the core's shared tables didn't read, so the game can't start");
      return gC
    }

    function JC() {
      null !== gC && (null !== kC ? kC.endGameHost(gC) : gC.closeGame()), gC = null, cC = null
    }
  },
  44749: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => yC
    });
    var IC = zC(169),
      wC = zC(10777);
    const cC = new Set(wC.i),
      gC = new Map;

    function yC(CC, FC) {
      let zC = gC.get(FC);
      void 0 === zC && (zC = new Map, gC.set(FC, zC));
      let wC = zC.get(CC);
      return void 0 === wC && (wC = `${CC}${(0,IC.q)(FC)}`, zC.set(CC, wC)), wC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);