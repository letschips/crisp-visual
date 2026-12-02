import { Notice, PluginSettingTab, Setting, setIcon } from 'obsidian';
import fs from 'fs';
import path from 'path';
import { discoverEagleLibraryPath, normalizeEaglePath } from './library/paths.js';
import { t } from './i18n.js';

function renderAboutCard(container) {
  const card = container.createEl('section', { cls: 'crisp-visual-about' });
  card.createEl('h3', { cls: 'crisp-visual-about__title', text: t('关于 Crisp Visual', 'About Crisp Visual') });
  card.createEl('p', {
    cls: 'crisp-visual-about__description',
    text: t('在 Obsidian 里浏览 Eagle 素材库：按目录、标签、颜色和比例找图，拖进笔记即可引用。', 'Browse your Eagle library in Obsidian: find images by folder, tag, color and ratio, then drag them into notes.')
  });
  const byline = card.createEl('p', { cls: 'crisp-visual-about__author' });
  byline.createSpan({ text: t('作者：', 'Author: ') });
  byline.createEl('a', {
    cls: 'crisp-visual-about__author-link',
    text: t('小红书 letschips', 'letschips on Xiaohongshu'),
    href: 'https://xhslink.cn/m/3MwtKu4822b',
    attr: { target: '_blank', rel: 'noopener noreferrer' }
  });
}

/** Describes what is at `rawPath`: { state: 'empty' | 'error' | 'warn' | 'ok', text }. */
export function describeLibraryPath(rawPath) {
  const p = normalizeEaglePath(rawPath || '');
  if (!p) return { state: 'empty', text: t('未设置。可以粘贴 .library 或其中 images 文件夹的路径。', 'Not set. Paste the path to a .library folder or its images folder.') };
  try {
    if (!fs.existsSync(p)) return { state: 'error', text: t(`路径不存在：${p}`, `Path does not exist: ${p}`) };
    if (!fs.statSync(p).isDirectory()) return { state: 'error', text: t(`不是文件夹：${p}`, `Not a folder: ${p}`) };
    const count = fs.readdirSync(p, { withFileTypes: true }).filter(e => e.isDirectory() && e.name.endsWith('.info')).length;
    return count > 0
      ? { state: 'ok', text: t(`已连接，${count} 项素材`, `Connected, ${count} asset(s)`) }
      : { state: 'warn', text: t('文件夹里没有 Eagle 素材（.info），请确认指向 .library/images', 'No Eagle assets (.info) in this folder. Make sure it points to .library/images') };
  } catch (e) {
    return { state: 'error', text: t(`读取失败：${e.message}`, `Read failed: ${e.message}`) };
  }
}

export class CrispVisualSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.licenseDraft = plugin.settings?.licenseCode || '';
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    const brandHeader = containerEl.createDiv({ cls: 'crisp-brand-header' });
    setIcon(brandHeader.createDiv({ cls: 'crisp-brand-logo' }), 'crisp-visual-icon');
    brandHeader.createEl('h2', { text: 'Crisp Visual' });
    containerEl.createEl('p', { text: t('找图、看图，就在笔记旁', 'Find and view images, right beside your notes'), cls: 'crisp-brand-slogan' });

    renderAboutCard(containerEl);

    new Setting(containerEl).setName(t('软件授权', 'License')).setHeading();

    const statusSetting = new Setting(containerEl).setName(t('当前激活状态', 'License status'));
    const licenseStatus = this.plugin.licenseManager ? this.plugin.licenseManager.getStatus() : { valid: false };
    if (licenseStatus.valid && licenseStatus.payload) {
      const owner = licenseStatus.payload.userName || t("Crisp 用户", "Crisp user");
      const product = licenseStatus.payload.product || "Crisp Suite";
      const expiry = licenseStatus.payload.expiresAt
        ? t(`，到期时间: ${String(licenseStatus.payload.expiresAt).split("T")[0]}`, `, expires ${String(licenseStatus.payload.expiresAt).split("T")[0]}`)
        : "";
      const verification = licenseStatus.source === "offline" ? t("离线验证", "verified offline") : t("在线验证", "verified online");
      statusSetting.setDesc(t(`✅ 已激活（${verification} · ${product} · 授权给: ${owner}${expiry}）`, `✅ Activated (${verification} · ${product} · licensed to: ${owner}${expiry})`));
      statusSetting.addButton(btn => btn
        .setButtonText(t('清除激活', 'Deactivate'))
        .setWarning()
        .onClick(async () => {
          this.plugin.settings.licenseCode = '';
          this.plugin.licenseManager.clear();
          this.licenseDraft = '';
          await this.plugin.saveSettings();
          new Notice(t('已清除当前插件激活信息', 'Plugin license cleared'));
          this.display();
        }));
    } else if (this.plugin.settings.licenseCode) {
      statusSetting.setDesc(t(`❌ 未激活（${licenseStatus.reason || "授权码无效"}）`, `❌ Not activated (${licenseStatus.reason || "Invalid license key"})`));
    } else {
      statusSetting.setDesc(t('❌ 未激活（支持 Crisp Suite 一码激活所有插件）', '❌ Not activated (a Crisp Suite key activates all plugins)'));
    }

    if (!licenseStatus.valid) {
      new Setting(containerEl)
        .setName(t('输入授权码', 'Enter license key'))
        .setDesc(t('一码激活所有 Crisp 插件（支持 Crisp Suite / Crisp Visual 授权码）', 'One key activates all Crisp plugins (Crisp Suite or Crisp Visual license key)'))
        .addText(text => {
          text.inputEl.type = 'password';
          text
            .setPlaceholder(t('粘贴 Crisp 授权码 (xxxx.xxxx)...', 'Paste Crisp license key (xxxx.xxxx)...'))
            .setValue(this.licenseDraft || this.plugin.settings.licenseCode)
            .onChange(val => { this.licenseDraft = val.trim(); });
        })
        .addButton(btn => btn
          .setButtonText(t('激活 / 验证', 'Activate / verify'))
          .setCta()
          .onClick(async () => {
            btn.setDisabled(true);
            btn.setButtonText(t('验证中...', 'Verifying...'));
            const res = await this.plugin.activateLicense(this.licenseDraft);
            new Notice(res.valid ? t('Crisp Visual 激活成功', 'Crisp Visual activated') : t(`激活失败：${res.reason || "未知错误"}`, `Activation failed: ${res.reason || "Unknown error"}`));
            this.display();
          }));
    }

    new Setting(containerEl).setName(t('素材库', 'Asset library')).setHeading();

    const mediaSetting = new Setting(containerEl).setName(t('Eagle 素材库路径', 'Eagle library path'));
    const statusEl = containerEl.createDiv({ cls: 'crisp-visual-path-status' });
    const updateStatus = rawVal => {
      const { state, text } = describeLibraryPath(rawVal);
      statusEl.className = `crisp-visual-path-status is-${state}`;
      statusEl.setText(text);
    };
    updateStatus(this.plugin.settings.mediaRoot);

    mediaSetting.addText(text => {
      text
        .setPlaceholder('/path/to/Library.library')
        .setValue(this.plugin.settings.mediaRoot)
        .onChange(async val => {
          this.plugin.settings.mediaRoot = normalizeEaglePath(val);
          await this.plugin.saveSettings();
          updateStatus(this.plugin.settings.mediaRoot);
          this.plugin.refreshOpenViews();
        });
      text.inputEl.addEventListener('input', e => updateStatus(e.target.value));
      text.inputEl.addEventListener('blur', () => {
        text.setValue(this.plugin.settings.mediaRoot);
        updateStatus(this.plugin.settings.mediaRoot);
      });
    });

    mediaSetting.addButton(btn => btn
      .setButtonText(t('自动查找', 'Auto-detect'))
      .onClick(async () => {
        const found = discoverEagleLibraryPath(this.app);
        if (!found) {
          new Notice(t('没有在库目录附近或「图片」文件夹里找到 Eagle 素材库，请手动填写', 'No Eagle library found near the vault or in the Pictures folder. Enter the path manually'));
          return;
        }
        this.plugin.settings.mediaRoot = found;
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
        new Notice(t(`已连接素材库：${path.basename(path.dirname(found))}`, `Connected to library: ${path.basename(path.dirname(found))}`));
        this.display();
      }));

    new Setting(containerEl)
      .setName(t('插入格式', 'Insert format'))
      .addDropdown(drop => drop
        .addOption('clickable_embed', t('图片，点击在 Eagle 中打开', 'Image, click to open in Eagle'))
        .addOption('standard_markdown', t('图片', 'Image'))
        .addOption('raw_link', t('链接到 Eagle', 'Link to Eagle'))
        .setValue(this.plugin.settings.insertFormat)
        .onChange(async val => {
          this.plugin.settings.insertFormat = val;
          await this.plugin.saveSettings();
        }));
  }
}
