export type ItemType = 'location' | 'listening' | 'speaking' | 'task';

export interface SheetItem {
  Type: ItemType;
  Title: string;
  Description: string;
  URL: string;
  Icon: string;
}

export interface AppState {
  items: SheetItem[];
  loading: boolean;
  error: string | null;
  activeTab: 'map' | 'listening' | 'speaking' | 'task';
}
