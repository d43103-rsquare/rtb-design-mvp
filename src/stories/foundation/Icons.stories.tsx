import type { Meta, StoryObj } from '@storybook/react';
import * as MuiIcons from '@mui/icons-material';
import * as React from 'react';

const meta = {
  title: 'Foundation/Icons',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// Figma 디자인 시스템 카테고리에 맞춘 아이콘 분류
// Categories: Action, Alert, Av, Communication, Content, Device, Editor, File, Hardware, Home, Image, Maps, Navigation, Notification, Places, Search, Social, Toggle
const iconCategories = {
  Action: [
    'Add', 'Remove', 'Delete', 'Edit', 'Save', 'Settings',
    'Check', 'Close', 'Done', 'Clear', 'Refresh', 'Sync', 'Undo', 'Redo',
    'AccountCircle', 'Print', 'Logout', 'Login', 'ExitToApp',
    'Launch', 'OpenInNew', 'Fullscreen', 'FullscreenExit',
    'Schedule', 'History', 'TrendingUp', 'TrendingDown',
    'ZoomIn', 'ZoomOut', 'AspectRatio', 'Autorenew',
    'Cached', 'ChangeCircle', 'Code', 'Compare', 'CopyAll',
    'CreditCard', 'Dashboard', 'DeleteForever', 'DeleteOutline',
    'Dns', 'DonutSmall', 'DragIndicator', 'DynamicFeed',
    'Eject', 'Extension', 'Face', 'Fingerprint', 'FlipToBack', 'FlipToFront',
    'GetApp', 'Gif', 'Grade', 'GroupWork', 'Highlight', 'HighlightOff',
    'HourglassEmpty', 'HourglassFull', 'Http', 'Https', 'Input',
    'InvertColors', 'Label', 'LabelImportant', 'Language', 'List',
    'LockClock', 'ManageAccounts', 'Maximize', 'Minimize', 'OfflinePin',
    'Opacity', 'OpenWith', 'Outbox', 'PanTool', 'Payment', 'Pending',
    'PendingActions', 'PermIdentity', 'PermMedia', 'PermScanWifi', 'Pets',
    'PlayForWork', 'PolymerSharp', 'PowerSettingsNew', 'QueryBuilder',
    'QuestionAnswer', 'Receipt', 'RecordVoiceOver', 'Redeem', 'Restore',
    'RestoreFromTrash', 'RestorePage', 'Room', 'Rounded', 'Rule',
    'SaveAlt', 'Savings', 'SettingsApplications', 'SettingsBackupRestore',
    'SettingsBluetooth', 'SettingsBrightness', 'SettingsCell', 'SettingsEthernet',
    'SettingsInputAntenna', 'SettingsInputComponent', 'SettingsInputComposite',
    'SettingsInputHdmi', 'SettingsInputSvideo', 'SettingsOverscan', 'SettingsPhone',
    'SettingsPower', 'SettingsRemote', 'SettingsVoice', 'Shop', 'ShopTwo',
    'ShoppingBasket', 'Source', 'SpeakerNotes', 'SpeakerNotesOff', 'Spellcheck',
    'StarRate', 'Stars', 'Sticky', 'Store', 'Subject', 'Subtitles',
    'SupervisedUserCircle', 'SupervisorAccount', 'SwapHorizontalCircle', 'SwapVerticalCircle',
    'Tab', 'TabUnselected', 'TheaterComedy', 'ThreeDRotation', 'Timeline',
    'Toc', 'Token', 'TouchApp', 'Translate', 'TurnedIn', 'TurnedInNot',
    'Update', 'UpdateDisabled', 'Upgrade', 'Verified', 'VerifiedUser',
    'ViewAgenda', 'ViewArray', 'ViewCarousel', 'ViewColumn', 'ViewComfy',
    'ViewDay', 'ViewHeadline', 'ViewInAr', 'ViewList', 'ViewModule',
    'ViewQuilt', 'ViewSidebar', 'ViewStream', 'ViewWeek', 'Visibility',
    'VisibilityOff', 'WatchLater', 'Wifi', 'WifiProtectedSetup', 'Work',
    'WorkOff', 'WorkOutline', 'Wysiwyg', 'YouTube',
  ],
  Alert: [
    'Error', 'ErrorOutline', 'Warning', 'WarningAmber', 'Info', 'InfoOutlined',
    'Help', 'HelpOutline', 'HelpCenter', 'Report', 'ReportProblem', 'NotificationImportant',
    'AddAlert', 'AutoDelete', 'OfflineBolt', 'NewReleases', 'PriorityHigh',
    'ReportGmailerrorred', 'RunningWithErrors', 'SyncProblem', 'SystemSecurityUpdate',
    'SystemSecurityUpdateGood', 'SystemSecurityUpdateWarning',
  ],
  Av: [
    'PlayArrow', 'Pause', 'Stop', 'SkipPrevious', 'SkipNext', 'FastRewind', 'FastForward',
    'VolumeUp', 'VolumeDown', 'VolumeMute', 'VolumeOff',
    'Mic', 'MicOff', 'MicNone', 'Videocam', 'VideocamOff',
    'Movie', 'MusicNote', 'MusicVideo', 'Headphones', 'Speaker',
    'Repeat', 'RepeatOne', 'RepeatOn', 'Shuffle', 'ShuffleOn', 'QueueMusic', 'Equalizer', 'Audiotrack',
    'Airplay', 'Cast', 'CastConnected', 'Subscriptions', 'PlaylistPlay', 'PlaylistAdd', 'PlaylistAddCheck',
    'Album', 'AvTimer', 'BrandingWatermark', 'CallToAction', 'ClosedCaption', 'ClosedCaptionOff',
    'ControlCamera', 'Explicit', 'FeaturedPlayList', 'FeaturedVideo', 'Fiber', 'FiberDvr',
    'FiberManualRecord', 'FiberNew', 'FiberPin', 'FiberSmartRecord', 'Forward10', 'Forward30',
    'Forward5', 'Games', 'GraphicEq', 'Hd', 'Hearing', 'HearingDisabled',
    'HighQuality', 'Interpreter', 'Library', 'LibraryAdd', 'LibraryAddCheck', 'LibraryBooks',
    'LibraryMusic', 'Loop', 'MicExternalOff', 'MicExternalOn', 'MissedVideoCall',
    'Note', 'NotInterested', 'PauseCircle', 'PauseCircleFilled', 'PauseCircleOutline',
    'PlayCircle', 'PlayCircleFilled', 'PlayCircleOutline', 'PlayDisabled', 'Queue',
    'Radio', 'RecentActors', 'RemoveFromQueue', 'Replay', 'Replay10', 'Replay30',
    'Replay5', 'ReplayCircleFilled', 'ScreenShare', 'SlowMotionVideo', 'Snooze',
    'SortByAlpha', 'Speed', 'StopCircle', 'StopScreenShare', 'Subtitles', 'SubtitlesOff',
    'SurroundSound', 'VideoCall', 'VideoLabel', 'VideoLibrary', 'VideoSettings',
    'Voicemail', 'VolumeDownAlt', 'Web', 'WebAsset', 'WebAssetOff',
  ],
  Communication: [
    'Email', 'Mail', 'MailOutline', 'Inbox', 'Send', 'Forum', 'Chat', 'ChatBubble',
    'ChatBubbleOutline', 'Message', 'Sms', 'Textsms', 'Comment', 'ModeComment',
    'Phone', 'PhoneEnabled', 'PhoneDisabled', 'Call', 'CallEnd',
    'ContactPhone', 'ContactMail', 'Contacts', 'PermContactCalendar',
    'AlternateEmail', 'ImportContacts', 'AddIcCall', 'Business', 'CallMade',
    'CallMerge', 'CallMissed', 'CallMissedOutgoing', 'CallReceived', 'CallSplit',
    'CancelPresentation', 'CellWifi', 'ClearAll', 'Co2', 'CommentBank',
    'ContactEmergency', 'ContactPage', 'Contacts', 'Dialpad', 'DialerSip',
    'Dialer', 'DocumentScanner', 'DomainVerification', 'Duo', 'ImportExport',
    'Invert', 'KeyOff', 'ListAlt', 'LiveHelp', 'LocationOff',
    'LocationOn', 'MailLock', 'MarkChatRead', 'MarkChatUnread', 'MarkEmailRead',
    'MarkEmailUnread', 'MarkUnreadChatAlt', 'Mms', 'MobileScreenShare', 'MoreTime',
    'Nat', 'NoSim', 'PausePresentation', 'PersonSearch', 'PhoneBluetoothSpeaker',
    'PhoneCallback', 'PhoneForwarded', 'PhoneInTalk', 'PhoneLocked', 'PhoneMissed',
    'PhonePaused', 'Phonelink', 'PhonelinkErase', 'PhonelinkLock', 'PhonelinkOff',
    'PhonelinkRing', 'PhonelinkSetup', 'PortableWifiOff', 'PresentToAll', 'Print',
    'PrintDisabled', 'QrCode', 'QrCode2', 'QrCodeScanner', 'ReadMore',
    'RingVolume', 'Rss', 'RssFeed', 'ScreenSearchDesktop', 'SentimentSatisfiedAlt',
    'Sip', 'SpeakerPhone', 'SpokenLanguage', 'StayCurrentLandscape', 'StayCurrentPortrait',
    'StayPrimaryLandscape', 'StayPrimaryPortrait', 'StopScreenShare', 'SwapCalls',
    'TextsmsOutlined', 'Unsubscribe', 'Voicemail', 'VpnKey', 'VpnKeyOff', 'Wifi', 'WifiCalling',
  ],
  Content: [
    'AddCircle', 'AddCircleOutline', 'RemoveCircle', 'RemoveCircleOutline',
    'Create', 'ContentCut', 'ContentCopy', 'ContentPaste', 'ContentPasteGo', 'ContentPasteOff',
    'ContentPasteSearch', 'Archive', 'Unarchive',
    'Flag', 'FlagOutlined', 'FlagCircle', 'ReportOff', 'Block',
    'Link', 'LinkOff', 'Gesture', 'Reply', 'ReplyAll', 'Forward',
    'SelectAll', 'Inventory', 'Inventory2', 'Ballot', 'HowToVote',
    'AddBox', 'AddLink', 'AddTask', 'Backspace', 'Bolt', 'Calculate',
    'ChangeHistory', 'Clear', 'CopyAll', 'Deselect', 'Drafts', 'DynamicForm',
    'FilterList', 'FilterListOff', 'FontDownload', 'FontDownloadOff',
    'Inbox', 'Insights', 'LowPriority', 'Mail', 'Markunread', 'MoveToInbox',
    'NextWeek', 'Outlined', 'Policy', 'Push', 'Redo', 'RemoveCircle',
    'Report', 'ReportGmailerrorred', 'Save', 'SaveAs', 'Shield', 'Sort',
    'Square', 'SquareFoot', 'Stacked', 'Stream', 'Tag', 'TextFormat',
    'TextRotateUp', 'TextRotateVertical', 'TextRotationAngledown', 'TextRotationAngleup',
    'TextRotationDown', 'TextRotationNone', 'Undo', 'Upcoming', 'Waves', 'Weekend',
    'Where', 'WhereToVote', 'Workspaces', 'WorkspacesFilled', 'WorkspacesOutline',
  ],
  Device: [
    'Smartphone', 'PhoneAndroid', 'PhoneIphone', 'Tablet', 'TabletMac', 'TabletAndroid',
    'Computer', 'DesktopMac', 'DesktopWindows', 'Laptop', 'LaptopMac', 'LaptopChromebook', 'LaptopWindows',
    'Tv', 'TvOff', 'Watch', 'WatchOff', 'Keyboard', 'KeyboardHide', 'KeyboardReturn', 'KeyboardTab',
    'KeyboardVoice', 'KeyboardAlt', 'KeyboardCapslock', 'KeyboardBackspace',
    'Mouse', 'Headset', 'HeadsetMic', 'HeadsetOff', 'Memory',
    'Storage', 'SdStorage', 'SdCard', 'SdCardAlert', 'Usb', 'UsbOff', 'Devices', 'DevicesOther', 'DevicesFold',
    'Battery0Bar', 'Battery1Bar', 'Battery2Bar', 'Battery3Bar', 'Battery4Bar', 'Battery5Bar', 'Battery6Bar',
    'BatteryFull', 'BatteryCharging20', 'BatteryCharging30', 'BatteryCharging50', 'BatteryCharging60',
    'BatteryCharging80', 'BatteryCharging90', 'BatteryChargingFull', 'BatteryAlert', 'BatterySaver', 'BatteryStd', 'BatteryUnknown',
    'SignalCellular0Bar', 'SignalCellular1Bar', 'SignalCellular2Bar', 'SignalCellular3Bar', 'SignalCellular4Bar',
    'SignalCellularAlt', 'SignalCellularConnectedNoInternet0Bar', 'SignalCellularConnectedNoInternet1Bar',
    'SignalCellularConnectedNoInternet2Bar', 'SignalCellularConnectedNoInternet3Bar', 'SignalCellularConnectedNoInternet4Bar',
    'SignalCellularNoSim', 'SignalCellularNodata', 'SignalCellularNull', 'SignalCellularOff',
    'SignalWifi0Bar', 'SignalWifi1Bar', 'SignalWifi1BarLock', 'SignalWifi2Bar', 'SignalWifi2BarLock',
    'SignalWifi3Bar', 'SignalWifi3BarLock', 'SignalWifi4Bar', 'SignalWifi4BarLock',
    'SignalWifiBad', 'SignalWifiConnectedNoInternet4', 'SignalWifiOff', 'SignalWifiStatusbar4Bar', 'SignalWifiStatusbarConnectedNoInternet4', 'SignalWifiStatusbarNull',
    'Bluetooth', 'BluetoothAudio', 'BluetoothConnected', 'BluetoothDisabled', 'BluetoothDrive', 'BluetoothSearching',
    'Brightness1', 'Brightness2', 'Brightness3', 'Brightness4', 'Brightness5', 'Brightness6', 'Brightness7', 'BrightnessAuto', 'BrightnessHigh', 'BrightnessLow', 'BrightnessMedium',
    'DataUsage', 'DeveloperMode', 'DeviceThermostat', 'DeviceHub', 'Dock', 'Dvr', 'Fax', 'Flashlight',
    'Gamepad', 'Gps', 'GpsFixed', 'GpsNotFixed', 'GpsOff', 'GraphicEq', 'Hdr',
    'LocationDisabled', 'LocationSearching', 'MobileFriendly', 'MobileOff', 'NetworkCell', 'NetworkCheck',
    'NetworkLocked', 'NetworkWifi', 'NetworkWifi1Bar', 'NetworkWifi2Bar', 'NetworkWifi3Bar',
    'Nfc', 'PermDataSetting', 'PermDeviceInformation', 'PointOfSale', 'PowerInput',
    'PrecisionManufacturing', 'QueuePlayNext', 'Reviews', 'Router', 'Scanner', 'ScreenLockLandscape',
    'ScreenLockPortrait', 'ScreenLockRotation', 'ScreenRotation', 'Screencast', 'Screenshot', 'ScreenshotMonitor',
    'SecurityUpdate', 'SecurityUpdateGood', 'SecurityUpdateWarning', 'SettingsSystemDaydream',
    'SimCard', 'SimCardAlert', 'SimCardDownload', 'SmartDisplay', 'SmartScreen',
    'SmartToy', 'Smartwatch', 'Speaker', 'SpeakerGroup', 'SpeakerPhone',
    'SplitscreenAdd', 'Splitscreen', 'Thermostat', 'ThermostatAuto',
    'TwelveMp', 'TwentyFourMp', 'TwentyOneMp', 'TwentyThreeMp', 'TwentyTwoMp',
    'Wallpaper', 'WbIncandescent', 'WbIridescent', 'Widgets', 'WifiLock', 'WifiOff', 'WifiTethering', 'WifiTetheringErrorRounded', 'WifiTetheringOff',
  ],
  Editor: [
    'FormatBold', 'FormatItalic', 'FormatUnderlined', 'FormatStrikethrough',
    'FormatAlignLeft', 'FormatAlignCenter', 'FormatAlignRight', 'FormatAlignJustify',
    'FormatListBulleted', 'FormatListNumbered', 'FormatListNumberedRtl', 'FormatIndentIncrease', 'FormatIndentDecrease',
    'FormatQuote', 'FormatSize', 'FormatColorFill', 'FormatColorText', 'FormatColorReset',
    'FormatClear', 'FormatLineSpacing', 'FormatPaint', 'FormatShapes', 'FormatTextdirectionLToR', 'FormatTextdirectionRToL',
    'Title', 'TextFields', 'ShortText', 'Notes', 'AttachFile', 'AttachMoney', 'InsertLink',
    'InsertPhoto', 'InsertChart', 'InsertChartOutlined', 'InsertComment', 'InsertDriveFile', 'InsertEmoticon', 'InsertInvitation', 'InsertPageBreak',
    'Functions', 'TableChart', 'TableRows', 'TableView',
    'BorderAll', 'BorderBottom', 'BorderClear', 'BorderColor', 'BorderHorizontal', 'BorderInner', 'BorderLeft',
    'BorderOuter', 'BorderRight', 'BorderStyle', 'BorderTop', 'BorderVertical',
    'AddComment', 'AreaChart', 'BarChart', 'BubbleChart', 'Checklist', 'ChecklistRtl',
    'DataArray', 'DataObject', 'DragHandle', 'Draw', 'EditNote', 'EditOff', 'EmojiSymbols',
    'FontDownload', 'FontDownloadOff', 'Height', 'Hexagon', 'Highlight', 'HighlightAlt', 'HorizontalDistribute',
    'HorizontalRule', 'HorizontalSplit', 'LinearScale', 'Margin', 'MergeType',
    'ModeEdit', 'ModeEditOutline', 'MonetizationOn', 'MoneyOff', 'MoneyOffCsred', 'Multiline',
    'Numbers', 'Padding', 'Pentagon', 'PieChart', 'PieChartOutline', 'PieChartOutlined',
    'Polyline', 'PostAdd', 'Publish', 'RawOff', 'RawOn', 'Rectangle', 'Schema',
    'ScatterPlot', 'Score', 'ShowChart', 'Space', 'SpaceBar', 'SquareFoot',
    'StackedBarChart', 'StackedLineChart', 'Straighten', 'Strikethrough',
    'Subscript', 'Superscript', 'TextDecrease', 'TextIncrease', 'TextRotateUp', 'TextRotateVertical',
    'TextRotationAngledown', 'TextRotationAngleup', 'TextRotationDown', 'TextRotationNone',
    'TypeSpecimen', 'Vertical', 'VerticalAlignBottom', 'VerticalAlignCenter', 'VerticalAlignTop',
    'VerticalDistribute', 'VerticalSplit', 'WrapText',
  ],
  File: [
    'Folder', 'FolderCopy', 'FolderDelete', 'FolderOff', 'FolderOpen', 'FolderShared', 'FolderSpecial', 'FolderZip',
    'CreateNewFolder', 'DriveFileMove', 'DriveFileRenameOutline', 'DriveFolderUpload',
    'InsertDriveFile', 'Description', 'Article', 'FilePresent', 'FileCopy', 'FileOpen',
    'PictureAsPdf', 'AudioFile', 'VideoFile', 'TextSnippet', 'NoteAdd', 'Note',
    'Attachment', 'AttachEmail', 'CloudUpload', 'CloudDownload', 'CloudSync', 'CloudDone', 'CloudOff', 'CloudQueue', 'Cloud', 'CloudCircle',
    'Upload', 'UploadFile', 'Download', 'DownloadDone', 'DownloadForOffline', 'Downloading',
    'FileUpload', 'FileDownload', 'FileDownloadDone', 'FileDownloadOff',
    'PermMedia', 'SnippetFolder', 'SourceNotes', 'Topic', 'WorkspacePremium', 'Workspaces',
    'BackupTable', 'RequestPage', 'RequestQuote', 'RuleFolder', 'Snippet',
  ],
  Hardware: [
    'Cast', 'CastConnected', 'CastForEducation', 'Computer', 'ConnectedTv', 'DesktopAccessDisabled',
    'DesktopMac', 'DesktopWindows', 'DeveloperBoard', 'DeveloperBoardOff', 'DeviceHub', 'DeviceUnknown',
    'DevicesOther', 'Dock', 'Gamepad', 'Headphones', 'HeadphonesBattery', 'Headset',
    'HeadsetMic', 'HeadsetOff', 'HomeMax', 'HomeMini', 'Keyboard', 'KeyboardAlt',
    'KeyboardArrowDown', 'KeyboardArrowLeft', 'KeyboardArrowRight', 'KeyboardArrowUp',
    'KeyboardBackspace', 'KeyboardCapslock', 'KeyboardCommandKey', 'KeyboardControlKey',
    'KeyboardDoubleArrowDown', 'KeyboardDoubleArrowLeft', 'KeyboardDoubleArrowRight', 'KeyboardDoubleArrowUp',
    'KeyboardHide', 'KeyboardOptionKey', 'KeyboardReturn', 'KeyboardTab', 'KeyboardVoice',
    'Laptop', 'LaptopChromebook', 'LaptopMac', 'LaptopWindows', 'Memory', 'Monitor',
    'MonitorHeart', 'MonitorWeight', 'Mouse', 'PhoneAndroid', 'PhoneIphone', 'Phonelink',
    'PhonelinkOff', 'PointOfSale', 'PowerInput', 'Router', 'Scanner', 'Security',
    'SecurityUpdate', 'SecurityUpdateGood', 'SecurityUpdateWarning', 'SimCard', 'SimCardAlert',
    'SimCardDownload', 'Smartphone', 'Speaker', 'SpeakerGroup', 'Tablet', 'TabletAndroid',
    'TabletMac', 'Toys', 'Tv', 'TvOff', 'VideogameAsset', 'VideogameAssetOff', 'Watch', 'WatchOff',
  ],
  Home: [
    'Home', 'HomeFilled', 'HomeMax', 'HomeMini', 'HomeRepairService', 'HomeWork', 'House', 'HouseSiding',
    'Cottage', 'Villa', 'Apartment', 'Cabin', 'Chalet', 'Bungalow', 'Houseboat', 'OtherHouses',
    'MeetingRoom', 'NoMeetingRoom', 'DoorBack', 'DoorFront', 'DoorSliding', 'Doorbell',
    'Sensor', 'SensorDoor', 'SensorOccupied', 'SensorWindow',
    'Bed', 'Bedroom', 'BedroomBaby', 'BedroomChild', 'BedroomParent',
    'Chair', 'ChairAlt', 'Desk', 'TableBar', 'TableRestaurant', 'Weekend',
    'Kitchen', 'Countertops', 'Microwave', 'SoupKitchen',
    'Bathroom', 'Bathtub', 'Shower', 'HotTub', 'Dry', 'DryCleaning',
    'AcUnit', 'Air', 'DeviceThermostat', 'Thermostat', 'ThermostatAuto', 'HeatPump',
    'WaterDrop', 'WaterDamage', 'Flood', 'Waves',
    'Bolt', 'Power', 'PowerOff', 'Outlet', 'ElectricalServices', 'ElectricBolt', 'ElectricCar', 'ElectricMeter', 'ElectricMoped', 'ElectricRickshaw', 'ElectricScooter',
    'Light', 'LightMode', 'Lightbulb', 'LightbulbCircle', 'LightbulbOutline',
    'FlashlightOn', 'FlashlightOff', 'Highlight',
    'Blinds', 'BlindsClosed', 'Curtains', 'CurtainsClosed', 'Roller', 'RollerShades', 'RollerShadesClosed',
    'Balcony', 'Deck', 'FenceGrade', 'Foundation', 'Gite', 'Grass', 'Roofing', 'Yard',
    'Blender', 'CoffeeMaker', 'Iron', 'Living', 'Propane', 'PropaneTank', 'Rice', 'Rv', 'Soap', 'Warehouse',
  ],
  Image: [
    'Image', 'ImageAspectRatio', 'ImageNotSupported', 'ImageSearch', 'BrokenImage', 'HideImage',
    'Photo', 'PhotoAlbum', 'PhotoCamera', 'PhotoCameraBack', 'PhotoCameraFront', 'PhotoFilter', 'PhotoLibrary', 'PhotoSizeSelectActual', 'PhotoSizeSelectLarge', 'PhotoSizeSelectSmall',
    'CameraAlt', 'Camera', 'CameraEnhance', 'CameraFront', 'CameraIndoor', 'CameraOutdoor', 'CameraRear', 'CameraRoll', 'Cameraswitch',
    'Collections', 'CollectionsBookmark', 'Panorama', 'PanoramaFishEye', 'PanoramaHorizontal', 'PanoramaHorizontalSelect', 'PanoramaPhotosphere', 'PanoramaPhotosphereSelect', 'PanoramaVertical', 'PanoramaVerticalSelect', 'PanoramaWideAngle', 'PanoramaWideAngleSelect',
    'Landscape', 'Portrait',
    'Crop', 'Crop169', 'Crop32', 'Crop54', 'Crop75', 'CropDin', 'CropFree', 'CropLandscape', 'CropOriginal', 'CropPortrait', 'CropRotate', 'CropSquare',
    'Adjust', 'AutoAwesome', 'AutoAwesomeMosaic', 'AutoAwesomeMotion', 'AutoFixHigh', 'AutoFixNormal', 'AutoFixOff',
    'Tune', 'FilterVintage', 'FilterTiltShift', 'FilterNone', 'FilterHdr', 'FilterFrames', 'FilterDrama', 'FilterCenterFocus', 'FilterBAndW', 'Filter9Plus', 'Filter9', 'Filter8', 'Filter7', 'Filter6', 'Filter5', 'Filter4', 'Filter3', 'Filter2', 'Filter1', 'Filter',
    'Colorize', 'Palette', 'Style',
    'Brush', 'Transform', 'RotateLeft', 'RotateRight', 'Rotate90DegreesCcw', 'Rotate90DegreesCw', 'Flip', 'FlipCameraAndroid', 'FlipCameraIos',
    'ZoomIn', 'ZoomInMap', 'ZoomOut', 'ZoomOutMap',
    'CenterFocusStrong', 'CenterFocusWeak', 'GridOn', 'GridOff', 'Grid3x3', 'Grid4x4', 'GridGoldenratio',
    'Straighten', 'Texture', 'Vignette', 'Blur', 'BlurCircular', 'BlurLinear', 'BlurOff', 'BlurOn', 'Grain',
    'Hdr', 'HdrEnhancedSelect', 'HdrOff', 'HdrOffSelect', 'HdrOn', 'HdrOnSelect', 'HdrPlus', 'HdrStrong', 'HdrWeak',
    'AddAPhoto', 'AddPhotoAlternate', 'Assistant', 'AssistantPhoto', 'Bedtime', 'BedtimeOff',
    'Brightness1', 'Brightness2', 'Brightness3', 'Brightness4', 'Brightness5', 'Brightness6', 'Brightness7',
    'BurstMode', 'Cases', 'Circle', 'ColorLens', 'Compare', 'Contrast',
    'ControlPoint', 'ControlPointDuplicate', 'Deblur', 'Dehaze', 'Details', 'DirtyLens',
    'Edit', 'Euro', 'Exposure', 'ExposureMinus1', 'ExposureMinus2', 'ExposurePlus1', 'ExposurePlus2', 'ExposureZero',
    'Face', 'FaceRetouchingNatural', 'FaceRetouchingOff', 'Flare', 'FlashAuto', 'FlashOff', 'FlashOn',
    'Gradient', 'Healing', 'Incomplete', 'Iso', 'LeakAdd', 'LeakRemove', 'Lens', 'LensBlur',
    'LinkedCamera', 'Logo', 'Loupe', 'MonochromePhotos', 'MotionPhotosAuto', 'MotionPhotosOff', 'MotionPhotosOn', 'MotionPhotosPause', 'MotionPhotosPaused',
    'Movie', 'MovieCreation', 'MovieFilter', 'MusicNote', 'MusicOff', 'MusicVideo', 'Nature', 'NaturePeople',
    'NavigateBefore', 'NavigateNext', 'Nightlife', 'Nightlight', 'NightlightRound', 'NightsStay',
    'NoFlash', 'NoPhotography', 'PanoramaWideAngle', 'PhotoFramework', 'PictureInPicture', 'PictureInPictureAlt',
    'RawOff', 'RawOn', 'Receipt', 'ReceiptLong', 'RemoveRedEye', 'Shutter', 'ShutterSpeed', 'Slideshow',
    'Straighten', 'Subtitles', 'SubtitlesOff', 'SwitchCamera', 'SwitchVideo', 'TagFaces', 'Timelapse', 'Timer', 'Timer10', 'Timer10Select', 'Timer3', 'Timer3Select', 'TimerOff',
    'Tonality', 'ViewComfy', 'ViewCompact', 'Vrpano', 'WbAuto', 'WbCloudy', 'WbIncandescent', 'WbIridescent', 'WbShade', 'WbSunny', 'WbTwighlight',
  ],
  Maps: [
    'Map', 'NearMe', 'NearMeDisabled', 'Navigation', 'Explore', 'ExploreOff',
    'LocationOn', 'LocationOff', 'LocationCity', 'LocationDisabled', 'LocationSearching',
    'Place', 'Room', 'PinDrop', 'AddLocation', 'AddLocationAlt', 'EditLocation', 'EditLocationAlt', 'WrongLocation',
    'Directions', 'DirectionsBike', 'DirectionsBoat', 'DirectionsBoatFilled', 'DirectionsBus', 'DirectionsBusFilled',
    'DirectionsCar', 'DirectionsCarFilled', 'DirectionsOff', 'DirectionsRailway', 'DirectionsRailwayFilled',
    'DirectionsRun', 'DirectionsSubway', 'DirectionsSubwayFilled', 'DirectionsTransit', 'DirectionsTransitFilled', 'DirectionsWalk',
    'Train', 'Tram', 'Subway', 'Flight', 'FlightClass', 'FlightLand', 'FlightTakeoff', 'FlightTakeoffSharp', 'Sailing', 'Snowmobile', 'TwoWheeler', 'Moped', 'Motorcycle', 'BikeScooter',
    'LocalTaxi', 'LocalParking', 'LocalGasStation', 'LocalCarWash', 'LocalActivity', 'LocalAirport',
    'Restaurant', 'RestaurantMenu', 'Hotel', 'LocalHospital', 'LocalPharmacy', 'LocalMall', 'LocalAtm',
    'LocalBar', 'LocalCafe', 'LocalConvenienceStore', 'LocalDining', 'LocalDrink', 'LocalFireDepartment',
    'LocalFlorist', 'LocalGroceryStore', 'LocalLaundryService', 'LocalLibrary', 'LocalOffer', 'LocalPhone',
    'LocalPizza', 'LocalPlay', 'LocalPolice', 'LocalPostOffice', 'LocalPrintshop', 'LocalSee', 'LocalShipping',
    'Traffic', 'MyLocation', 'GpsFixed', 'GpsNotFixed', 'GpsOff',
    'Commute', 'Connecting', 'ConnectingAirports', 'Departure', 'DepartureBoard', 'Design', 'EBike', 'ElectricBike', 'ElectricCar', 'ElectricMoped', 'ElectricRickshaw', 'ElectricScooter',
    'EvStation', 'FastFood', 'Fastfood', 'FoodBank', 'Forest', 'Hail', 'Handyman', 'Hardware', 'Hiking', 'Ice', 'IceSkating', 'Kayaking', 'Kitesurfing', 'Landscape', 'Layers', 'LayersClear',
    'MapOutlined', 'Mediation', 'Mode', 'ModeOfTravel', 'Money', 'Moped', 'MultipleStop', 'Museum', 'NaturePeople', 'NoTransfer', 'NotListedLocation',
    'Park', 'PedalBike', 'PersonPin', 'PersonPinCircle', 'Pest', 'PestControl', 'PestControlRodent', 'Plumbing', 'ProductionQuantityLimits', 'RailwayAlert',
    'RamenDining', 'Route', 'RunCircle', 'SafetyCheck', 'SafetyDivider', 'Satellite', 'SatelliteAlt', 'SetMeal',
    'Signpost', 'Skateboarding', 'Sledding', 'Snowboarding', 'Snowshoeing', 'SocialDistance', 'SoupKitchen', 'SportsBar', 'Stadium', 'Storefront', 'Streetview',
    'SupportAgent', 'Surfing', 'Takeout', 'TakeoutDining', 'Terrain', 'Theater', 'TireRepair', 'Tour', 'TransferWithinAStation', 'Transit', 'TransitEnterexit',
    'TripOrigin', 'Volunteer', 'Warehouse', 'WineBar', 'Zoom',
  ],
  Navigation: [
    'ArrowUpward', 'ArrowDownward', 'ArrowForward', 'ArrowBack', 'ArrowForwardIos', 'ArrowBackIos', 'ArrowBackIosNew',
    'ArrowDropUp', 'ArrowDropDown', 'ArrowLeft', 'ArrowRight', 'ArrowCircleDown', 'ArrowCircleLeft', 'ArrowCircleRight', 'ArrowCircleUp',
    'ArrowOutward', 'ArrowRightAlt',
    'ChevronLeft', 'ChevronRight', 'ExpandLess', 'ExpandMore', 'ExpandCircleDown',
    'KeyboardArrowUp', 'KeyboardArrowDown', 'KeyboardArrowLeft', 'KeyboardArrowRight',
    'KeyboardDoubleArrowDown', 'KeyboardDoubleArrowLeft', 'KeyboardDoubleArrowRight', 'KeyboardDoubleArrowUp',
    'FirstPage', 'LastPage', 'NavigateBefore', 'NavigateNext',
    'UnfoldLess', 'UnfoldLessDouble', 'UnfoldMore', 'UnfoldMoreDouble', 'DoubleArrow', 'DoubleArrowOutlined',
    'SubdirectoryArrowLeft', 'SubdirectoryArrowRight',
    'Menu', 'MenuBook', 'MenuOpen', 'MoreHoriz', 'MoreVert', 'Apps', 'AppsOutage',
    'Cancel', 'CancelOutlined', 'CancelPresentation', 'Close', 'CloseFullscreen',
    'FullscreenExit', 'Fullscreen', 'OfflineShare',
    'Refresh', 'Replay', 'Campaign', 'Check', 'SwitchLeft', 'SwitchRight',
    'NorthEast', 'NorthWest', 'SouthEast', 'SouthWest', 'East', 'West', 'North', 'South',
    'Redo', 'Undo', 'Restore', 'Autorenew', 'Cached',
  ],
  Notification: [
    'Notifications', 'NotificationsActive', 'NotificationsNone', 'NotificationsOff', 'NotificationsPaused',
    'NotificationAdd', 'Circle', 'CircleNotifications',
    'Announcement', 'Campaign', 'Upcoming',
    'EventAvailable', 'EventBusy', 'EventNote', 'Event', 'EventRepeat', 'EventSeat', 'Today', 'DateRange',
    'AccessAlarm', 'AccessAlarms', 'AccessTime', 'AccessTimeFilled', 'Timer', 'TimerOff', 'Timelapse', 'Timer10', 'Timer3',
    'LowPriority', 'ReportGmailerrorred', 'RunningWithErrors',
    'Alarm', 'AlarmAdd', 'AlarmOff', 'AlarmOn', 'Snooze',
    'DoNotDisturb', 'DoNotDisturbAlt', 'DoNotDisturbOff', 'DoNotDisturbOn', 'DoNotDisturbOnTotalSilence',
    'DriveFolderUpload', 'Fax', 'LiveTv', 'MarkAsUnread', 'MarkChatRead', 'MarkChatUnread', 'MarkEmailRead', 'MarkEmailUnread',
    'Message', 'Mms', 'MoreTime', 'NetworkCheck', 'NetworkLocked',
    'OnlinePrediction', 'PhoneCallback', 'PhoneMissed', 'PhonePaused', 'Power', 'PowerOff',
    'PriorityHigh', 'QuestionMark', 'Sms', 'SmsFailed', 'SmsOutlined', 'Support', 'SupportAgent',
    'SyncDisabled', 'SyncLock', 'SyncProblem', 'SystemUpdate', 'SystemUpdateAlt',
    'Time', 'TimeToLeave', 'TravelExplore', 'Update', 'UpdateDisabled', 'Vibration', 'Wifi', 'WifiOff',
  ],
  Places: [
    'Business', 'BusinessCenter', 'Store', 'Storefront', 'ShoppingCart', 'ShoppingCartCheckout', 'ShoppingBag', 'ShoppingBasket',
    'LocalCafe', 'LocalBar', 'LocalPizza', 'LocalDining', 'Fastfood', 'Restaurant', 'RestaurantMenu',
    'ApartmentRounded', 'Castle', 'Domain', 'DomainAdd', 'DomainDisabled', 'DomainVerification',
    'School', 'AccountBalance', 'Church', 'Mosque', 'Synagogue', 'Temple', 'TempleHindu', 'TempleBuddhist',
    'MedicalServices', 'MedicalInformation', 'Medication', 'MedicationLiquid', 'Healing', 'HealthAndSafety', 'LocalHospital', 'LocalPharmacy',
    'Park', 'Forest', 'Beach', 'BeachAccess', 'Pool', 'FitnessCenter', 'SportsBasketball', 'SportsBar', 'SportsCricket', 'SportsEsports', 'SportsFootball', 'SportsGolf', 'SportsGymnastics', 'SportsHandball', 'SportsHockey', 'SportsKabaddi', 'SportsMartialArts', 'SportsMma', 'SportsMotorsports', 'SportsRugby', 'SportsSoccer', 'SportsTennis', 'SportsVolleyball',
    'Adb', 'AirportShuttle', 'AllInclusive', 'Apartment', 'Attractions', 'Bakery', 'BathroomRounded', 'BedroomBaby', 'BedroomChild', 'BedroomParent',
    'Bento', 'BreakfastDining', 'Brunch', 'BrunchDining', 'Cabin', 'Cake', 'Carpenter', 'Casino', 'Chalet', 'ChildCare', 'ChildFriendly',
    'CleanHands', 'CleaningServices', 'Crib', 'Countertops', 'Deck', 'DesignServices', 'DinnerDining', 'Dry', 'DryCleaning',
    'Egg', 'EggAlt', 'Elderly', 'ElderlyWoman', 'Elevator', 'Escalator', 'EscalatorWarning', 'FamilyRestroom', 'Fence',
    'FireExtinguisher', 'Fireplace', 'Foundation', 'Gite', 'GolfCourse', 'Grass',
    'HolidayVillage', 'HotTub', 'House', 'HouseInset', 'HouseSiding', 'Houseboat', 'Icecream', 'Kitchen', 'Liquor', 'Living', 'LivingRoom',
    'Lunch', 'LunchDining', 'Microwave', 'NightShelter', 'NightShelterRounded', 'NightlifeRounded', 'NoFood', 'NoDrinks', 'NoMeals', 'NoMealsOuline',
    'OtherHouses', 'Outdoor', 'Patio', 'Pool', 'Rice', 'RiceBowl', 'RoofingRounded', 'Room', 'RoomService', 'Rv', 'RvHookup', 'Sauna',
    'SetMeal', 'Shower', 'SmokeFree', 'SmokingRooms', 'Soap', 'SoupKitchen', 'Spa', 'Stadia', 'Stairs', 'Storefront', 'Stroller', 'Tapas', 'TourRounded', 'Umbrella',
    'Villa', 'WaterDrop', 'Wheelchair', 'WheelchairPickup', 'WineBar', 'Yard',
  ],
  Search: [
    'Search', 'SearchOff', 'FindInPage', 'FindReplace', 'ManageSearch', 'TravelExplore', 'YoutubeSearchedFor',
    'FilterAlt', 'FilterAltOff', 'FilterList', 'FilterListOff', 'FilterNone', 'Filter1', 'Filter2', 'Filter3', 'Filter4', 'Filter5', 'Filter6', 'Filter7', 'Filter8', 'Filter9', 'Filter9Plus',
    'Sort', 'SortByAlpha', 'SwapVert', 'SwapHoriz', 'Reorder', 'ViewList',
    'ViewModule', 'ViewComfy', 'ViewComfyAlt', 'ViewAgenda', 'ViewColumn', 'ViewQuilt', 'ViewStream', 'ViewTimeline', 'ViewWeek', 'ViewDay', 'ViewArray', 'ViewCarousel', 'ViewCozy', 'ViewHeadline', 'ViewInAr', 'ViewKanban', 'ViewSidebar',
    'GridView', 'TableRows', 'TableView', 'AutoAwesomeMosaic', 'DashboardCustomize', 'Dashboard',
    'Explore', 'ExploreOff', 'Preview', 'Pageview', 'Visibility', 'VisibilityOff',
    'Adjust', 'DisplaySettings', 'ImageSearch', 'PageviewOutlined', 'Policy', 'QueryStats', 'Saved', 'SavedSearch', 'ScreenSearchDesktop', 'SearchOutlined', 'SettingsInputComponent', 'Source', 'Troubleshoot', 'Tune', 'TuneOutlined',
  ],
  Social: [
    'Person', 'PersonAdd', 'PersonAddAlt', 'PersonAddAlt1', 'PersonRemove', 'PersonRemoveAlt1', 'PersonOff', 'PersonOutline', 'PersonPin', 'PersonPinCircle', 'PersonSearch',
    'People', 'PeopleAlt', 'PeopleOutline', 'Group', 'GroupAdd', 'GroupRemove', 'GroupOff', 'GroupWork', 'Groups', 'Groups2', 'Groups3',
    'Public', 'PublicOff', 'Language', 'Translate', 'ConnectWithoutContact', 'Connecting',
    'Share', 'ShareLocation', 'ThumbUp', 'ThumbUpAlt', 'ThumbUpOffAlt', 'ThumbDown', 'ThumbDownAlt', 'ThumbDownOffAlt', 'ThumbsUpDown',
    'Mood', 'MoodBad', 'SentimentSatisfied', 'SentimentSatisfiedAlt', 'SentimentDissatisfied', 'SentimentNeutral', 'SentimentVeryDissatisfied', 'SentimentVerySatisfied',
    'EmojiEvents', 'EmojiEmotions', 'EmojiFoodBeverage', 'EmojiNature', 'EmojiObjects', 'EmojiPeople', 'EmojiSymbols', 'EmojiTransportation',
    'Cake', 'CardGiftcard', 'Celebration', 'WorkspacePremium', 'Psychology', 'PsychologyAlt',
    'Face', 'Face2', 'Face3', 'Face4', 'Face5', 'Face6', 'FaceRetouchingNatural', 'FaceRetouchingOff',
    'Badge', 'Boy', 'Diversity1', 'Diversity2', 'Diversity3', 'Elderly', 'ElderlyWoman', 'Engineering', 'Female', 'Girl', 'Male', 'Man', 'Man2', 'Man3', 'Man4', 'Wc', 'Woman', 'Woman2',
    'FollowTheSigns', 'Handshake', 'History', 'HistoryEdu', 'HistoryToggleOff', 'HowToReg', 'IosShare', 'Leaderboard',
    'LocalActivity', 'Loyalty', 'MarkEmailRead', 'MarkEmailUnread', 'Masks', 'Military', 'MilitaryTech', 'NightShelter', 'NoAccounts',
    'Notifications', 'NotificationsSocial', 'OutdoorGrill', 'Pages', 'PartyMode', 'PeopleAlt', 'Percent', 'PermIdentity', 'PersonalInjury', 'PersonalVideo', 'Podcasts', 'Poll',
    'RecommendOutlined', 'RecordVoiceOver', 'ReduceCapacity', 'RememberMe', 'Reviews', 'SafetyDivider', 'School', 'SelfImprovement', 'Sick', 'SingleBed',
    'Sports', 'SportsScore', 'Star', 'StarBorder', 'StarHalf', 'StarOutline', 'StarPurple500', 'StarRate', 'Stars', 'SupervisedUserCircle', 'SupervisorAccount',
    'SwitchAccount', 'Tag', 'ThumbDownSharp', 'ThumbsUpDown', 'Transfer', 'TransferWithinAStation', 'Volunteer', 'VolunteerActivism', 'Whatshot', 'Woo', 'WorkspacePremium', 'Workspaces',
  ],
  Toggle: [
    'ToggleOn', 'ToggleOff', 'RadioButtonChecked', 'RadioButtonUnchecked',
    'CheckBox', 'CheckBoxOutlineBlank', 'IndeterminateCheckBox',
    'Star', 'StarBorder', 'StarHalf', 'StarOutline', 'StarPurple500', 'StarRate',
    'Favorite', 'FavoriteBorder', 'FavoriteOutlined',
    'Bookmark', 'BookmarkAdd', 'BookmarkAdded', 'BookmarkBorder', 'BookmarkOutlined', 'BookmarkRemove', 'Bookmarks', 'BookmarksOutlined',
    'PushPin', 'PushPinOutlined', 'OutlinedFlag', 'Flag', 'FlagCircle', 'FlagOutlined',
    'Visibility', 'VisibilityOff', 'Lock', 'LockOpen', 'LockOutlined', 'LockClock', 'LockPerson', 'LockReset', 'NoEncryption', 'NoEncryptionGmailerrorred',
    'LightMode', 'DarkMode', 'Brightness4', 'Brightness5', 'Brightness6', 'Brightness7', 'BrightnessAuto', 'BrightnessHigh', 'BrightnessLow', 'BrightnessMedium',
    'WifiOff', 'Wifi', 'WifiCalling', 'WifiCalling3', 'WifiChannel', 'WifiFind', 'WifiLock', 'WifiPassword', 'WifiProtectedSetup', 'WifiTethering', 'WifiTetheringError', 'WifiTetheringErrorRounded', 'WifiTetheringOff',
    'BluetoothDisabled', 'Bluetooth', 'BluetoothAudio', 'BluetoothConnected', 'BluetoothDrive', 'BluetoothSearching',
    'AirplanemodeActive', 'AirplanemodeInactive', 'FlightMode',
    'NotificationsActive', 'NotificationsNone', 'NotificationsOff', 'NotificationsPaused',
    'VolumeUp', 'VolumeDown', 'VolumeMute', 'VolumeOff',
    'PlayArrow', 'Pause', 'Stop', 'PlayCircle', 'PauseCircle', 'StopCircle',
    'PowerSettingsNew', 'Power', 'PowerOff', 'PowerInput',
    'Sync', 'SyncAlt', 'SyncDisabled', 'SyncLock', 'SyncProblem',
  ],
} as const;

// MUI Icons에서 아이콘 이름인지 확인하는 함수
const isIconName = (key: string): boolean => {
  // Outlined, Rounded, Sharp, TwoTone 변형 제외 (기본 아이콘만 표시)
  if (key.endsWith('Outlined') || key.endsWith('Rounded') || key.endsWith('Sharp') || key.endsWith('TwoTone')) {
    return false;
  }
  // 대문자로 시작하는 것만 아이콘 (소문자로 시작하는 것은 유틸리티)
  return /^[A-Z]/.test(key);
};

// 모든 MUI 아이콘 목록 가져오기 (기본 스타일만)
const getAllIconNames = (): string[] => {
  return Object.keys(MuiIcons)
    .filter(key => isIconName(key))
    .sort();
};

// 카테고리에 포함되지 않은 아이콘 찾기
const getUncategorizedIcons = (): string[] => {
  const allCategorizedIcons = new Set(
    Object.values(iconCategories).flat()
  );
  return getAllIconNames().filter(name => !allCategorizedIcons.has(name));
};

const IconItem = ({ name }: { name: string }) => {
  const Icon = (MuiIcons as Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>>)[name];
  if (!Icon) return null;

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-shadow min-w-[100px]">
      <Icon style={{ width: 24, height: 24, color: '#616161' }} />
      <code className="text-[11px] text-gray-500 text-center break-all">{name}</code>
    </div>
  );
};

const IconGrid = ({ icons, title, count }: { icons: readonly string[] | string[]; title: string; count?: number }) => (
  <div className="mb-8">
    <h3 className="text-base font-semibold mb-4 text-gray-900">
      {title} {count !== undefined && <span className="text-gray-400 font-normal">({count})</span>}
    </h3>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
      {icons.map((name) => (
        <IconItem key={name} name={name} />
      ))}
    </div>
  </div>
);

// Overview of all icons by category (Figma 카테고리 기준 + 미분류 아이콘)
export const Overview: Story = {
  render: () => {
    const uncategorizedIcons = getUncategorizedIcons();
    const totalCategorized = Object.values(iconCategories).flat().length;
    const totalIcons = totalCategorized + uncategorizedIcons.length;

    return (
      <div className="p-6 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Icons</h2>
          <p className="text-sm text-gray-600 mb-4">
            Modulor 디자인 시스템은 <strong>Material Design Icons</strong>를 사용합니다.
            <br />
            아래는 Figma 디자인 시스템 카테고리에 맞춰 정리된 아이콘 목록입니다.
          </p>
          <p className="text-sm font-medium text-primary-600 mb-2">
            총 {totalIcons}개 아이콘 (카테고리별 {totalCategorized}개 + 미분류 {uncategorizedIcons.length}개)
          </p>
          <p className="text-xs text-gray-400 mb-6">
            카테고리: Action, Alert, Av, Communication, Content, Device, Editor, File, Hardware, Home, Image, Maps, Navigation, Notification, Places, Search, Social, Toggle
          </p>
        </div>

        {Object.entries(iconCategories).map(([category, icons]) => (
          <IconGrid key={category} icons={icons} title={category} count={icons.length} />
        ))}

        {uncategorizedIcons.length > 0 && (
          <IconGrid icons={uncategorizedIcons} title="Uncategorized" count={uncategorizedIcons.length} />
        )}
      </div>
    );
  },
};

// Icon Sizes
export const Sizes: Story = {
  render: () => {
    const SizeDemo = ({ size, label }: { size: number; label: string }) => (
      <div className="flex flex-col items-center gap-2">
        <MuiIcons.Notifications style={{ width: size, height: size, color: '#616161' }} />
        <code className="text-xs text-gray-500">{label}</code>
      </div>
    );

    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Icon Sizes</h2>
        <p className="text-sm text-gray-600 mb-6">
          아이콘은 다양한 크기로 사용할 수 있습니다. 기본 크기는 24px입니다.
        </p>
        <div className="flex gap-8 items-end">
          <SizeDemo size={16} label="16px (xs)" />
          <SizeDemo size={20} label="20px (sm)" />
          <SizeDemo size={24} label="24px (md)" />
          <SizeDemo size={32} label="32px (lg)" />
          <SizeDemo size={40} label="40px (xl)" />
          <SizeDemo size={48} label="48px (2xl)" />
        </div>
      </div>
    );
  },
};

// Icon Colors
export const Colors: Story = {
  render: () => {
    const ColorDemo = ({ label, color }: { label: string; color: string }) => (
      <div className="flex flex-col items-center gap-2">
        <MuiIcons.Favorite style={{ width: 24, height: 24, color }} />
        <code className="text-xs text-gray-500">{label}</code>
      </div>
    );

    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Icon Colors</h2>
        <p className="text-sm text-gray-600 mb-6">
          CSS 변수나 직접 색상 값을 사용하여 아이콘 색상을 지정할 수 있습니다.
        </p>
        <div className="flex gap-8">
          <ColorDemo label="gray-500" color="#9E9E9E" />
          <ColorDemo label="gray-700" color="#616161" />
          <ColorDemo label="gray-900" color="#212121" />
          <ColorDemo label="primary-500" color="#B6A7F6" />
          <ColorDemo label="red-500" color="#F43022" />
          <ColorDemo label="green-500" color="#17B26A" />
          <ColorDemo label="yellow-500" color="#FFC800" />
        </div>
      </div>
    );
  },
};

// Usage Examples
export const UsageExamples: Story = {
  render: () => (
    <div className="p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Usage Examples</h2>
        <p className="text-sm text-gray-600 mb-6">
          Material Icons를 사용하는 다양한 방법입니다.
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="text-base font-semibold mb-3">Basic Import</h3>
          <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`import { Home, Search, Notifications } from '@mui/icons-material';

// Usage
<Home />
<Search style={{ width: 32, height: 32 }} />
<Notifications style={{ color: '#5E44CB' }} />`}
          </pre>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="text-base font-semibold mb-3">With Tailwind CSS</h3>
          <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`import { Favorite } from '@mui/icons-material';

// Use className for sizing (requires sx prop or style)
<Favorite style={{ width: '1.5rem', height: '1.5rem' }} className="text-red-500" />`}
          </pre>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="text-base font-semibold mb-3">Button with Icon</h3>
          <div className="flex gap-4 mt-4">
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors">
              <MuiIcons.Add style={{ width: 20, height: 20 }} />
              Add Item
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              <MuiIcons.Download style={{ width: 20, height: 20 }} />
              Download
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
              <MuiIcons.Delete style={{ width: 20, height: 20 }} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  ),
};
