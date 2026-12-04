import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  catchError,
  EMPTY,
  exhaustMap,
  from,
  merge,
  Subject,
  switchMap,
  tap,
} from 'rxjs';

import { FileNode } from '@models/tree.model';
import { ApiService } from '@services/api.service';
import { FileSystemService } from '@services/file-system.service';
import { I18nService } from '@services/i18n.service';
import { PlatformService } from '@services/platform.service';
import { StateService } from '@services/state.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { extractErrorMessage } from '@core/utils/type-guards';

@Component({
  selector: 'app-paths-panel',
  templateUrl: './paths-panel.component.html',
  styleUrl: './paths-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [TranslatePipe],
})
export class PathsPanelComponent {
  protected readonly state = inject(StateService);
  protected readonly platform = inject(PlatformService);
  protected readonly fileSystem = inject(FileSystemService);
  private readonly api = inject(ApiService);
  private readonly i18n = inject(I18nService);

  protected readonly browseDesktopTrigger$ = new Subject<void>();

  private readonly desktopFolderHandler$ = this.browseDesktopTrigger$.pipe(
    exhaustMap(() => {
      if (!this.platform.isDesktop()) {
        return EMPTY;
      }
      return this.api.selectFolder().pipe(
        switchMap((res) => {
          if (!res.success || !res.path) {
            return EMPTY;
          }
          this.state.isGenerating.set(true);
          return this.api
            .scanDirectory(res.path, this.state.scanOptions())
            .pipe(
              tap((tree: FileNode) => {
                this.state.setRootNode(tree, res.path);
              }),
              switchMap(() => from(this.state.generatePayload())),
              tap(() => {
                this.state.isGenerating.set(false);
              }),
              catchError((err: unknown) => {
                this.state.isGenerating.set(false);
                const message = extractErrorMessage(err);
                this.state.appendLog(
                  this.i18n.t('paths.scanError', { message }),
                );
                return EMPTY;
              }),
            );
        }),
        catchError((err: unknown) => {
          const message = extractErrorMessage(err);
          this.state.appendLog(this.i18n.t('paths.dialogError', { message }));
          return EMPTY;
        }),
      );
    }),
  );

  private readonly sideEffects$ = merge(this.desktopFolderHandler$);

  constructor() {
    this.sideEffects$.pipe(takeUntilDestroyed()).subscribe();
  }

  protected onProjectDirChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      const path = event.target.value.trim();
      this.state.setRootPath(path);
    }
  }

  protected async browseProjectDir(): Promise<void> {
    if (this.platform.isDesktop()) {
      this.browseDesktopTrigger$.next();
      return;
    }

    try {
      const res = await this.fileSystem.openDirectoryPicker(
        this.state.scanOptions(),
      );
      if (res.rootNode) {
        this.state.setRootNode(res.rootNode);
        this.state.setProjectGitignoreRules(res.gitignoreRules);
        await this.state.generatePayload();
      }
    } catch (err: unknown) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      if (!isAbort) {
        const message = extractErrorMessage(err);
        this.state.appendLog(this.i18n.t('paths.openDirError', { message }));
      }
    }
  }
}
