import { SheetItem } from '../types';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx_Dw9ENs1AWfkz4OAxgSocHuhnavjDomcmjMkaLHeXmfu8SUEz6bdb2_f0aBCw3JfT/exec';

export async function fetchSheetData(): Promise<SheetItem[]> {
  try {
    const response = await fetch(APPS_SCRIPT_URL);
    if (!response.ok) {
      throw new Error('Məlumat yüklənərkən xəta baş verdi');
    }
    const data = await response.json();
    // The Apps Script usually returns an array of objects
    return data as SheetItem[];
  } catch (error) {
    console.error('Sheet fetch error:', error);
    throw error;
  }
}
