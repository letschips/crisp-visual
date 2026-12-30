# Crisp Visual

> **Apple-Aesthetic Visual Asset Gallery & DAM Engine for Obsidian** — Direct Eagle library integration, local Vision OCR, color palette filtering, and seamless markdown dragging.

Part of the **Crisp Series** for Obsidian by [letschips](https://github.com/letschips).

---

## ✨ Features

- 🖼️ **Masonry Gallery**: Thumbnails stream straight from disk and render in batches, so large libraries stay responsive. Newest items fill the first row; three densities.
- 🦅 **Native Eagle Library Integration**: Directly mounts your local Eagle library (`.library/images`), automatically reading folders hierarchy, color palettes, tags, and ratings without bloating your iCloud vault.
- 🔍 **Local Offline macOS Vision OCR**: Offline Chinese and English text recognition with Apple's Vision framework. The helper ships inside `main.js` (universal binary), so BRAT and manual installs get it too. Recognized text becomes searchable.
- ⚡ **Clipboard & Drop Capture**: Paste (`Cmd + V`) or drop images into the gallery to add them to your Eagle library. The real image format and size are read from the file.
- 🎨 **Filter Panel**: Filter by dominant color, aspect ratio, star rating and file format from one panel.
- 🏁 **Grayscale Inspiration Mode**: One-click monochrome toggle to strip away color and focus strictly on layout composition, typographic hierarchy, and value contrast.
- 🏷️ **Dynamic Sidebar Tag Navigator**: Aggregates all tags across your asset library for fast one-click filtering.
- 🔬 **Inspector**: Press `←` / `→` to move through the current results, `Esc` to close. Click a color swatch to copy its HEX code; set star ratings in place.
- 📝 **Notes**: Drag images into notes, or insert them at the cursor of the note you used last. Assets can also be recorded in a note's `eagle` property.
- 🔗 **Link Repair**: When an asset is renamed in Eagle, notes that show it get a reminder. Review the list, then repair the image links. Also available as the command **Repair broken image links**.
- 💎 **ANKS RAW Cards (optional)**: In vaults that use ANKS (`Topics/self-media/raw/inbox` exists), generate `RAW-YYYYMMDD-<id>.md` cards linked back to Eagle. Other vaults never see this option.

---

## 🚀 Quick Start

### 1. Open Crisp Visual
- Click the **Television (📺) icon** in Obsidian left ribbon, or
- Open the Command Palette (`Cmd + P`) and run `Crisp Visual: 打开视觉资产画廊`.

### 2. Connect Your Eagle Library
- On first launch, Crisp Visual will automatically scan and detect any `.library` in your vault or pictures folder.
- You can also go to **Settings → Crisp Visual** and select your Eagle library `images` directory.

### 3. Capture & Search
- Press `Cmd + V` anywhere in the gallery to capture your clipboard.
- Type in the search box to filter by file name, tags, or OCR-extracted text.

---

## 📦 Installation

### Method 1: Via BRAT (Recommended)
1. Install and enable the **[Obsidian42 - BRAT](https://github.com/TfTHacker/obsidian42-brat)** community plugin.
2. Open Obsidian Settings → **BRAT** → **Add Beta plugin**.
3. Enter `letschips/crisp-visual` and click **Add Plugin**.
4. Enable **Crisp Visual** under **Community plugins**.

### Method 2: Manual Installation
1. Download the latest release (`main.js`, `manifest.json`, `styles.css`) from [Releases](https://github.com/letschips/crisp-visual/releases).
2. Create a folder named `crisp-visual` in your Obsidian vault plugins directory:
   `<VaultFolder>/.obsidian/plugins/crisp-visual/`
3. Copy `main.js`, `manifest.json`, and `styles.css` into that folder.
4. Reload Obsidian (`Cmd + R`) and enable **Crisp Visual** in Settings → Community Plugins.

---

## ⚙️ Settings

| Setting | Description | Default |
| :--- | :--- | :--- |
| **Media Root Path** | Path to your Eagle library `images` folder | Auto-detected |
| **Insert Format** | Image that opens Eagle when clicked / plain image / link to Eagle | Image that opens Eagle |
| **Software License** | Single key activates all Crisp plugins (Crisp Suite / Crisp Visual) | Auto-discovered from suite |

---

## Activation and Preview

Without a valid activation, the gallery shows only an activation card and does not scan or watch the asset library. Browsing, search, import, note insertion, drag export, link copying, OCR, rating changes, topic binding, and RAW-card creation require activation.

The first activation needs an internet connection. After that, this device works offline for up to 45 days, and going online once renews it. Server-side revocation, seat counts, and device warnings cannot be checked while offline.

## 🛠 OCR helper

`native/` holds the Swift source and build script of the macOS Vision OCR helper that ships inside `main.js`, so what runs on your machine can be audited.

## 🔒 Privacy & Software Policy

- **100% Local-First**: All image scanning, indexing, thumbnail loading, and OCR processing run entirely on your local machine. No images, notes, or prompts are ever uploaded to any cloud server.
- **Zero Cloud Leakage**: License verification communicates with the Crisp license service (`https://license.letschips.xyz/api/verify-device`) to verify the license and register the vault and device. This verification does not send note content.

---

## 多设备与授权名额 / Vault seats and devices

同一授权下，同一个库在多台设备上共用一个名额。请同步库标识后在新设备上联网验证。过去 30 天内，同一个库有 6 台或更多设备联网验证时只显示提醒，不会因此锁定授权。

库标识保存在库配置目录的 `crisp-vault-id.json`（默认目录为 `.obsidian`）。如果没有同步这个文件，不同设备可能被当作不同的库。无法读取或创建库标识时，兼容验证可能按旧的设备方式计数。请勿把授权码粘贴到公开反馈里。

Devices that share the same vault ID use one seat on the same license. Sync the vault ID before verifying on a new device. Six or more devices using that vault in the last 30 days trigger a warning, not a lock.

The vault ID lives in the vault configuration folder in `crisp-vault-id.json` (under `.obsidian` by default). If this file does not sync, devices may count as separate vaults. When a vault ID cannot be read or created, compatibility checks can still count by device. Never paste your license key into a public issue.

## 📄 License

[Crisp Proprietary License](LICENSE) © 2026 [letschips](https://github.com/letschips)
