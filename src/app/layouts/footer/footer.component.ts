import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiService } from '@services/api.service';
import { FileSystemService } from '@services/file-system.service';
import { I18nService } from '@services/i18n.service';
import { PlatformService } from '@services/platform.service';
import { StateService } from '@services/state.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import {
  extractErrorMessage,
  hasSaveFilePicker,
  sanitizeProjectContextFileName,
} from '@core/utils/type-guards';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [TranslatePipe],
})
export class FooterComponent {
  protected readonly state = inject(StateService);
  protected readonly platform = inject(PlatformService);
  private readonly fileSystem = inject(FileSystemService);
  private readonly api = inject(ApiService);
  private readonly i18n = inject(I18nService);

  private readonly isCopied = signal<boolean>(false);
  private readonly isSaved = signal<boolean>(false);

  readonly isExportDisabled = computed<boolean>(() => {
    return this.state.generatedPayload().length === 0;
  });

  readonly downloadFileName = computed<string>(() => {
    const rawName =
      this.fileSystem.currentProjectName() || this.state.rootPath() || 'code';

    const normalized = rawName.trim().replace(/\\/g, '/').replace(/\/+$/, '');
    const segments = normalized.split('/').filter(Boolean);
    const projectName = segments.pop() || normalized;

    return sanitizeProjectContextFileName(projectName);
  });

  readonly copyButtonText = computed<string>(() => {
    return this.isCopied()
      ? this.i18n.t('footer.copied')
      : this.i18n.t('footer.copyToClipboard');
  });

  readonly saveButtonText = computed<string>(() => {
    return this.isSaved()
      ? this.i18n.t('footer.saved')
      : this.i18n.t('footer.saveToFile');
  });

  protected async copyToClipboard(): Promise<void> {
    const payload = this.state.generatedPayload();
    if (!payload) {
      return;
    }

    try {
      await navigator.clipboard.writeText(payload);
      this.isCopied.set(true);
      setTimeout(() => this.isCopied.set(false), 2000);
    } catch {
      alert(this.i18n.t('footer.copyError'));
    }
  }

  protected async downloadContextFile(): Promise<void> {
    const payload = this.state.generatedPayload();
    if (!payload) {
      return;
    }

    const defaultName = this.downloadFileName();

    if (this.platform.isDesktop()) {
      let targetPath = '';
      try {
        const res = await firstValueFrom(
          this.api.selectSaveFile(defaultName, '.txt'),
        );
        if (res.success && res.path) {
          targetPath = res.path;
        }
      } catch {
        targetPath = '';
      }

      if (targetPath) {
        this.api.saveFile(targetPath, payload).subscribe({
          next: () => {
            this.state.appendLog(
              this.i18n.t('footer.logSavedDisk', { path: targetPath }),
            );
            this.isSaved.set(true);
            setTimeout(() => this.isSaved.set(false), 2000);
          },
          error: (err: unknown) => {
            const msg = extractErrorMessage(err);
            this.state.appendLog(
              this.i18n.t('footer.logSaveError', { message: msg }),
            );
            alert(this.i18n.t('footer.logSaveError', { message: msg }));
          },
        });
      }
      return;
    }

    const mimeType = 'text/plain;charset=utf-8';

    if (hasSaveFilePicker(window)) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: defaultName,
          types: [
            {
              description: this.i18n.t('footer.textDocument'),
              accept: { [mimeType]: ['.txt'] },
            },
          ],
        });
        const writable = await handle.createWritable();
        await writable.write(payload);
        await writable.close();
        this.state.appendLog(
          this.i18n.t('footer.logFileSavedSuccess', { name: defaultName }),
        );
        this.isSaved.set(true);
        setTimeout(() => this.isSaved.set(false), 2000);
        return;
      } catch (err: unknown) {
        const isAbort = err instanceof Error && err.name === 'AbortError';
        if (isAbort) {
          return;
        }
      }
    }

    const blob = new Blob([payload], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = defaultName;
    anchor.click();
    URL.revokeObjectURL(url);
    this.state.appendLog(
      this.i18n.t('footer.logFileSaved', { name: defaultName }),
    );
    this.isSaved.set(true);
    setTimeout(() => this.isSaved.set(false), 2000);
  }
}
