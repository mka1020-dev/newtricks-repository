EDA Builder is an offline workbench for schematics, PCB layout, 3D assemblies and circuit simulation. This is a preview for evaluation. Keep a copy of your project ZIPs before updating.

| Device | Installation |
| --- | --- |
| Mac with Apple silicon or Intel, macOS 13 or newer | Download the universal DMG, open it and double-click **Install EDA Builder**. The installer creates an app in your Applications folder and a Desktop shortcut. |
| Windows x64 | Run the EXE to install for your account and create Desktop and Start menu shortcuts. |
| iPad or iPhone | [Open EDA Builder in Safari](https://mka1020-dev.github.io/newtricks-repository/eda-builder/index.html). Tap **Share → Add to Home Screen**, enable **Open as Web App** when offered and tap **Add**. Open the new icon while connected and wait for **Ready offline**. |
| Android 9 or newer | Use the Android APK on a compatible device or [open the web app in Chrome](https://mka1020-dev.github.io/newtricks-repository/eda-builder/index.html) and choose **Install app**. |

The Mobile ZIP contains the self-hostable web app and installation guide. The iPad edition uses a Home Screen web app. There is no App Store or IPA distribution in this preview. Each device stores its own projects. Use **Export ZIP** and **Open file** to move a design with its history.

### Example boards

Download **EDA-Builder-0.6.0-Examples.zip**. Extract it and open a JSON in `projects` for the routed board or in `stages` for an earlier step. For a complete revision history, **Build example** in the app generates the schematic, placement, routing and saved simulation results. No personal designs are included.

### Offline tools

The Mac and Windows installers include the editor, file store, reference catalog and STEP reader. Choose **Design → Performance and Batch Checks** to check boards, read back Gerbers and rerun saved SPICE decks locally. Rendering uses the GPU when available and falls back to software. **File → Open Terminal in Projects** opens a local shell in the desktop library. The optional ChatGPT action opens the browser after confirmation. It does not upload project files.

### Before installing

The Mac build is locally signed and has no Apple notarization. The Windows build has no publisher certificate. The Android build is signed for direct distribution. Follow your device’s normal security policy. Use the HTTPS web app if native installation is unavailable. SHA256SUMS.txt lists the installer digests.

The Apple silicon Mac installer was tested locally. Phone and tablet checks used simulated browsers. No physical mobile hardware was tested. These tools and generic example designs need engineering review before fabrication.
