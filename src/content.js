export const shots = [
  [
    "studio",
    "Capture panel",
    "Choose Record, pick an area or a full screen, then switch on the inputs you need.",
  ],
  [
    "region",
    "Recording controls",
    "A red dashed line marks the region. The compact bar shows elapsed time, stop, pause and device controls.",
  ],
  [
    "prefs",
    "Capture settings",
    "Select a display, quality limit, file formats and input devices.",
  ],
  [
    "still",
    "Screenshot mode",
    "Switch to Screenshot to capture a region or the entire selected display.",
  ],
  [
    "editing",
    "Screenshot editor",
    "Move or resize the selection and use the tools underneath to mark it up.",
  ],
  [
    "library",
    "Local gallery",
    "Search by name or filter by type. Preview a video or reopen a screenshot for editing.",
  ],
];
export const features = [
  [
    "scan",
    "Flexible capture",
    "Record an entire display or drag to frame just the area you need.",
    "Choose a monitor in Settings. Adjust the selection before pressing Start recording. The selected rectangle stays in place even if a window moves.",
    0,
  ],
  [
    "audio-lines",
    "Microphone & system audio",
    "Capture your voice, computer sound, or both on the same recording.",
    "Switch on each source before starting. Mute enabled sources during a take. System audio depends on Windows playback capture and is unavailable in compatibility mode.",
    2,
  ],
  [
    "video",
    "Movable webcam",
    "Place your camera inside the frame before you start recording.",
    "Drag the circular preview during setup or move it while recording. Switching it off releases the camera and keeps it off for the next take.",
    0,
  ],
  [
    "pause",
    "Pause & resume",
    "Leave breaks out of the recording and the timer.",
    "Press Alt+Q to pause or resume. The region outline turns amber when paused. Use Alt+S to stop even when controls are hidden.",
    1,
  ],
  [
    "pencil-line",
    "Screenshot markup",
    "Add arrows, text, highlights, freehand lines and shapes.",
    "Hold Shift with Rectangle or Oval to draw a square or circle. Change colors, undo edits and copy directly to the clipboard.",
    4,
  ],
  [
    "images",
    "Local gallery",
    "Find recordings and screenshots together on your PC.",
    "Search by name, preview, copy images or export files. Edit a screenshot again and download a separate PNG. Deleting a capture sends the original to the Recycle Bin.",
    5,
  ],
  [
    "sliders-horizontal",
    "Quality & formats",
    "Choose 720p, 1080p or original resolution.",
    "Quality presets cap the output size. MP4 converts to H.264 after capture. WebM skips conversion. Pick PNG for sharp text or JPEG for photos.",
    2,
  ],
  [
    "keyboard",
    "Capture shortcuts",
    "Start a selection or save a full display without opening the panel.",
    "Ctrl+Print Screen opens the editor after selection. Shift+Print Screen immediately saves a full screenshot. Check availability and change shortcuts in Settings.",
    3,
  ],
  [
    "panel-right",
    "Floating toolbar",
    "Keep capture controls at the edge of your display.",
    "Hover to expand, drag the dotted grip to move, or pin the tab closed. Double-click the tray icon to restore hidden controls.",
    1,
  ],
];
export const faq = [
  [
    "Basics",
    "What is Take One Screen Recorder?",
    "A Windows desktop app for recording a display or region, annotating screenshots and managing captures on your PC.",
  ],
  [
    "Basics",
    "Which Windows versions are supported?",
    "The desktop build targets 64-bit Windows 10 and Windows 11 on x64 PCs.",
  ],
  [
    "Recording",
    "How do I start recording?",
    "Hover over the right-edge tab, open Home and choose Record. Pick Selected area, drag a rectangle, then click Start recording. Alt+S stops the take.",
  ],
  [
    "Files",
    "Where are recordings saved?",
    "Open Videos → Take One or select Open folder in the gallery. Use Download to save a separate copy elsewhere.",
  ],
  [
    "Setup",
    "How do I install Take One?",
    "Use the Download page to find the full Windows setup file. Verify its checksum, run the installer and follow the prompts.",
  ],
  [
    "Basics",
    "Is Take One free?",
    "Take One works without an account. Pricing and redistribution terms have not been published here. Ask the developer before redistributing the app.",
  ],
  [
    "Audio",
    "Can I record system audio?",
    "Yes. Enable System audio before recording. Compatibility mode cannot capture Windows playback.",
  ],
  [
    "Audio",
    "Can I record my microphone?",
    "Yes. Choose a microphone in Settings and enable it before recording. Allow desktop microphone access in Windows privacy settings.",
  ],
  [
    "Recording",
    "Can I change recording quality?",
    "Yes. Settings offers 720p and 1080p limits, plus Original size. A small selection stays small.",
  ],
  [
    "Files",
    "What video formats are supported?",
    "MP4 (H.264 with AAC when audio is included) and WebM. If MP4 conversion fails, look for the WebM file.",
  ],
  [
    "Recording",
    "Can I record a selected window?",
    "You can draw a region around the window. Take One records that part of the display, so overlapping windows may appear. It does not track a moving window.",
  ],
  [
    "Basics",
    "Does recording require internet access?",
    "Screen capture and local saving work offline. Windows voice typing may use online speech recognition.",
  ],
  [
    "Setup",
    "How do I update the application?",
    "Finish recording, quit from the tray and run the latest full Windows installer. The built-in update checker is inactive in 3.2.1.",
  ],
  [
    "Setup",
    "How do I uninstall the application?",
    "Quit from the system tray. Open Windows Settings → Apps, find Take One in the installed apps list and choose Uninstall. Your captures remain in Videos → Take One.",
  ],
  [
    "Support",
    "Where can I report bugs?",
    "Use Report a bug on the Contact page. Include the app version, Windows version, steps and exact error. Remove personal information.",
  ],
  [
    "Support",
    "How can I request a new feature?",
    "Choose Request a feature on the Contact page and describe the task you want to accomplish.",
  ],
  [
    "Recording",
    "How do I keep the camera off?",
    "Switch Camera off before or during a recording. Version 3.2.1 remembers Off across recordings and restarts. Enabling it mid-recording applies only to that take.",
  ],
];
export const docs = [
  [
    "start",
    "Getting started",
    [
      [
        "Install and launch",
        "Get the full installer from Download. Check the SHA-256 value against the published asset, run setup and open Take One from Start. For a portable build, extract the entire ZIP and keep its files together.",
      ],
      [
        "Find the controls",
        "Hover over the tab halfway down the right edge of your main screen. Select Home for the capture panel. The pushpin keeps the tab collapsed until clicked. The eye keeps controls open when safe. Closing the toolbar hides it. Double-click the system tray icon to restore it.",
      ],
      [
        "Set up a test",
        "Open Settings, choose your display and click Done. Start with a short recording and check the result in the gallery before a long session.",
      ],
    ],
  ],
  [
    "record",
    "Record a video",
    [
      [
        "Frame the screen",
        "Choose Record → Selected area. Enable any audio inputs you need. Drag a box on the display. Move or resize it before capture. Esc cancels. Full screen can start immediately when Camera is off.",
      ],
      [
        "Position your webcam",
        "Enable Camera before capture for a live circular preview. Drag it inside the recording area, then click Start recording or press Enter. Move it again if needed. Turning it off is remembered.",
      ],
      [
        "Pause, stop and save",
        "The outline sits outside a selected region. Controls appear below or above when space allows. Press Alt+Q to pause or resume. Devices may remain active when paused. Stop with the red square or Alt+S. Wait for MP4 conversion before quitting.",
      ],
    ],
  ],
  [
    "images",
    "Take a screenshot",
    [
      [
        "Select and edit",
        "Press Ctrl+Print Screen and drag over the content. Pull the handles to resize. Pick a color, then draw an arrow or a shape. Select Text, click, type and press Enter. Ctrl+Z undoes and Ctrl+Y redoes.",
      ],
      [
        "Copy or save",
        "Use Ctrl+C to copy and Ctrl+V to paste into an image-capable app. Ctrl+S saves to the gallery. Shift+Print Screen saves the whole chosen display immediately.",
      ],
    ],
  ],
  [
    "options",
    "Settings & files",
    [
      [
        "Video and images",
        "Use 720p for smaller recordings, 1080p for detail or Original size to keep source resolution. MP4 takes extra time and disk space. Choose WebM for immediate saving. PNG suits text and JPEG suits photos.",
      ],
      [
        "Audio and shortcuts",
        "Select the microphone and webcam in Settings. Enable System audio for computer playback. Use headphones to reduce echo. Check shortcut availability and change conflicts. During capture Ctrl+Shift+F8 toggles the camera and Ctrl+Shift+F9 toggles an enabled mic.",
      ],
      [
        "Find your files",
        "Recordings and screenshots go to Videos → Take One. Open the gallery with the folder icon. Download creates a copy at a chosen location. Use Edit on a screenshot to copy or download a marked-up version. Delete moves the original to the Recycle Bin.",
      ],
    ],
  ],
  [
    "help",
    "Troubleshooting",
    [
      [
        "Recording will not start",
        "Close Settings, reselect a connected monitor and try the toolbar with all inputs off. Select at least 16 × 16 logical pixels. If capture constraints fail, compatibility mode uses a lower frame rate without system sound.",
      ],
      [
        "No sound or camera",
        "Check Windows Settings → Privacy (Privacy & security on Windows 11) → Camera or Microphone. Allow desktop apps access. Close competing apps, reselect the device and enable it before capture. Check mute and Windows playback.",
      ],
      [
        "Missing output",
        "Wait for conversion. Check Videos → Take One for a WebM file and verify free space. The gallery filters out renamed files that no longer start with Take One.",
      ],
      [
        "Unexpected exit",
        "Reopen Take One, try a short WebM recording with devices off and reconnect inputs one at a time. If the issue repeats, report the exact steps and versions through Contact.",
      ],
    ],
  ],
];
