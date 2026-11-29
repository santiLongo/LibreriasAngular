import { TemplateRef } from "@angular/core";
import { IconKey } from "../../types/icons";

export interface GridConfig<T> {
  columns: GridColumn<T>[];
  menuActions?: GridMenuAction<T>[];
  toolBarActions?: GridToolBarAction<T>[];
  selectableSettings?: SelectebleSettings<T>;
  isEditable?: boolean;
  /** Filas colapsables. Si no se pasa, la grilla no muestra la columna de expandir. */
  expandable?: ExpandableSettings<T>;
  /**
   * Identidad estable de la fila. La usan el trackBy, el cache de edición y el
   * estado de expandidas. Sin esto la grilla cae al índice, y entonces las
   * filas abiertas se cierran al cambiar de página.
   */
  rowKey?: (row: T) => string;

  /**
   * Deja ajustar el ancho de las columnas arrastrando el borde del header.
   * Prende el layout fijo de la tabla; conviene darle width a las columnas
   * para que el reparto inicial sea el que vos querés.
   */
  resizableColumns?: boolean;

  /**
   * Scroll interno de la grilla. Si no se pasa, la tabla crece con las filas y
   * no scrollea.
   */
  scroll?: GridScrollSettings;
}

/**
 * Con esto la tabla se parte en header, cuerpo y pie: scrollea sólo el cuerpo y
 * el header queda fijo arriba.
 */
export interface GridScrollSettings {
  /**
   * Alto máximo del cuerpo, y lo único que hay para configurar. Un número se
   * toma como px, o cualquier medida CSS ('50vh', '30rem').
   *
   * El horizontal va solo: la tabla ocupa como mínimo el ancho del contenedor
   * y la barra aparece únicamente si las columnas no entran.
   *
   * Si la grilla tiene totales, la fila de totales queda fija abajo.
   */
  y?: number | string;
}

export type GridColumnType = 'text' | 'numeric' | 'date' | 'template' | 'group';

export type GridColumnFormat =
  | '{0:0}'
  | '{0:1}'
  | '{0:2}'
  | 'cuit'
  | 'ddMMyyyy hh:MM:ss'
  | 'ddMMyyyy hh:MM'
  | 'ddMMyyyy'
  | 'ddMMyy'
  | 'ddMM';

/** Operación con la que se calcula el total de una columna */
export type GridSummaryType = 'sum' | 'avg' | 'count' | 'min' | 'max';

/** `true` equivale a 'sum'. La función recibe las filas y devuelve el total. */
export type GridSummary<T> = boolean | GridSummaryType | ((rows: T[]) => number);

export class GridColumn<T> {
  key: keyof T;
  title: string;
  type: GridColumnType;
  format?: GridColumnFormat;
  filter?: boolean = false;
  hidden?: boolean = false;
  sortable?: boolean = true;
  editable?: boolean = false;
  template?: TemplateRef<any>;
  editTemplate?: TemplateRef<any>;

  /**
   * Columnas hijas cuando type es 'group'. Arma un header de dos filas: el
   * título del grupo arriba y las hijas abajo. Sólo un nivel de anidamiento;
   * filtro, orden, edición y totales siguen trabajando sobre las hijas.
   *
   * La key del grupo no se usa para nada (no hay dato que mostrar): poné la de
   * cualquiera de las hijas.
   */
  group?: GridColumn<T>[];

  /** Muestra el total de la columna en el pie de la grilla */
  summarize?: GridSummary<T>;

  /** Ancho de la columna: un número se toma como px, o cualquier medida CSS ('20%', '12rem') */
  width?: number | string;

  /** Poné false para clavar el ancho de esta columna cuando la grilla es resizableColumns */
  resizable?: boolean;
}

export interface ExpandableSettings<T> {
  /** Contenido de la fila expandida. Recibe { $implicit: row, row } */
  template: TemplateRef<any>;
  /** Qué filas se pueden abrir. Si no se pasa, todas. Siempre arrancan cerradas. */
  esExpandible?: (row: T) => boolean;
}

export class GridMenuAction<T> {
  key: string;
  label: string;
  icon?: IconKey;

  hidden?: (row: T) => boolean;
  disabled?: (row: T) => boolean;

  onClick: (row: T) => void;
}

export class GridToolBarAction<T> {
  key: string;
  label: string;
  icon?: IconKey;
  type: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
  hidden?: boolean;
  disabledOnEmptyRows?: boolean = false
  disabled?: (rows: T[]) => boolean;
  /** No hace falta cuando el botón trae options: el click abre el menú */
  onClick?: (rows: T[]) => void;
  position?: 'left' | 'right';
  /**
   * Convierte el botón en un desplegable: al tocarlo muestra estas opciones y
   * cada una ejecuta su propio onClick con las filas seleccionadas.
   */
  options?: GridToolBarOption<T>[];
}

export class GridToolBarOption<T> {
  key: string;
  label: string;
  icon?: IconKey;
  hidden?: boolean;
  disabled?: (rows: T[]) => boolean;
  onClick: (rows: T[]) => void;
}

export class SelectebleSettings<T>{
  type: 'multiple' | 'single' = 'single'
  selectable: boolean = true;
  esSelectable?: (row: T) => boolean
}
