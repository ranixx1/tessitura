
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

import { Portal } from '../models/portal';
import { Categoria } from '../models/categoria';
import { Subtopico } from '../models/subtopico';

export interface CriarPortalRequest {
  nome: string;
  descricao: string;
}

@Injectable({
  providedIn: 'root',
})
export class PortalConfigService {
  private readonly apiUrl = environment.jiraApiUrl;

  constructor(private readonly http: HttpClient) {}

  listarPortais(): Observable<Portal[]> {
    return this.http.get<Portal[]>(
      `${this.apiUrl}/config/chamados/portais`,
    );
  }

  criarPortal(request: CriarPortalRequest): Observable<Portal> {
    return this.http.post<Portal>(
      `${this.apiUrl}/config/chamados/portais`,
      request,
    );
  }

  deletarPortal(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/config/chamados/portais/${id}`,
    );
  }

  listarCategoriasPorPortal(portalId: number): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(
      `${this.apiUrl}/config/chamados/portais/${portalId}/categorias`,
    );
  }

  listarSubtopicosPorCategoria(categoriaId: number): Observable<Subtopico[]> {
    return this.http.get<Subtopico[]>(
      `${this.apiUrl}/config/chamados/categorias/${categoriaId}/subtopicos`,
    );
  }
}
