
import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';
import { APP_ROUTES } from '../../../../core/constants/routes.constants';

import { Portal } from '../../../portal/models/portal';
import { PortalConfigService } from '../../../portal/services/portal-config.service';

import { CardComponent } from '../../../../shared/components/card/card';
import { ButtonComponent } from '../../../../shared/components/button/button';
import { LoadingComponent } from '../../../../shared/components/loading/loading';
import { AlertComponent } from '../../../../shared/components/alert/alert';

@Component({
  selector: 'app-portals-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardComponent,
    ButtonComponent,
    LoadingComponent,
    AlertComponent,
  ],
  templateUrl: './portals-management.html',
  styleUrl: './portals-management.scss',
})
export class PortalsManagementComponent implements OnInit {
  private readonly portalConfigService = inject(PortalConfigService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly router = inject(Router);

  portais: Portal[] = [];

  loading = true;
  saving = false;
  deletingId: number | null = null;

  errorMessage = '';
  successMessage = '';
  filtroTexto = '';

  mostrarFormulario = false;

  novoPortal = {
    nome: '',
    descricao: '',
  };

  ngOnInit(): void {
    this.carregarPortais();
  }

  carregarPortais(): void {
    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.portalConfigService.listarPortais().subscribe({
      next: (portais) => {
        this.portais = portais;
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erro ao carregar portais:', error);

        this.errorMessage = 'Não foi possível carregar os portais.';
        this.loading = false;

        this.cdr.detectChanges();
      },
    });
  }

  get portaisFiltrados(): Portal[] {
    const termo = this.filtroTexto.trim().toLocaleLowerCase();

    if (!termo) {
      return this.portais;
    }

    return this.portais.filter((portal) =>
      [
        portal.nome,
        portal.codigo,
        portal.descricao ?? '',
      ].some((campo) =>
        campo.toLocaleLowerCase().includes(termo),
      ),
    );
  }

  abrirFormulario(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.novoPortal = {
      nome: '',
      descricao: '',
    };

    this.mostrarFormulario = true;

    this.cdr.detectChanges();
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;

    this.novoPortal = {
      nome: '',
      descricao: '',
    };

    this.cdr.detectChanges();
  }

  criarPortal(): void {
    const nome = this.novoPortal.nome.trim();
    const descricao = this.novoPortal.descricao.trim();

    if (!nome) {
      this.errorMessage = 'Informe o nome do portal.';
      this.cdr.detectChanges();
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.cdr.detectChanges();

    this.portalConfigService.criarPortal({
      nome,
      descricao,
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mostrarFormulario = false;

        this.novoPortal = {
          nome: '',
          descricao: '',
        };

        this.successMessage = 'Portal criado com sucesso.';

        this.cdr.detectChanges();

        this.carregarPortais();
      },
      error: (error) => {
        console.error('Erro ao criar portal:', error);

        this.saving = false;

        this.errorMessage =
          error.status === 409
            ? 'Já existe um portal com esses dados.'
            : 'Não foi possível criar o portal.';

        this.cdr.detectChanges();
      },
    });
  }

  excluirPortal(portal: Portal): void {
    const confirmar = window.confirm(
      `Deseja realmente excluir o portal "${portal.nome}"?`,
    );

    if (!confirmar) {
      return;
    }

    this.deletingId = portal.id;
    this.errorMessage = '';
    this.successMessage = '';

    this.cdr.detectChanges();

    this.portalConfigService.deletarPortal(portal.id).subscribe({
      next: () => {
        this.deletingId = null;
        this.successMessage = 'Portal excluído com sucesso.';

        this.cdr.detectChanges();

        this.carregarPortais();
      },
      error: (error) => {
        console.error('Erro ao excluir portal:', error);

        this.deletingId = null;

        this.errorMessage =
          error.status === 409 || error.status === 500
            ? 'Não foi possível excluir. Verifique se existem categorias ou chamados vinculados a este portal.'
            : 'Ocorreu um erro ao excluir o portal.';

        this.cdr.detectChanges();
      },
    });
  }

  abrirGerenciamento(portal: Portal): void {
    this.router.navigate(['/admin/portais', portal.id]);
  }

  trackByPortalId(index: number, portal: Portal): number {
    return portal.id;
  }
}
