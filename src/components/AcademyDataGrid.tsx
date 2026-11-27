import {useEffect, useMemo, useState} from 'react';
import {
  AllCommunityModule,
  type ColDef,
  type GridOptions,
  ModuleRegistry,
  colorSchemeDarkBlue,
  colorSchemeLight,
  themeQuartz,
} from 'ag-grid-community';
import {AgGridReact} from 'ag-grid-react';
import {Search} from 'lucide-react';

ModuleRegistry.registerModules([AllCommunityModule]);

const lightAcademyTheme = themeQuartz.withPart(colorSchemeLight).withParams({
  fontFamily: '"Manrope", system-ui, -apple-system, sans-serif',
  headerFontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  headerFontWeight: 700,
  headerBackgroundColor: '#F8FAFC',
  headerTextColor: '#141B29',
  backgroundColor: '#FFFFFF',
  foregroundColor: '#141B29',
  borderColor: '#E2E8F0',
  oddRowBackgroundColor: '#FAFCFF',
  rowHoverColor: '#FEF2F2',
  accentColor: '#D41922',
  borderRadius: 12,
  wrapperBorderRadius: 12,
  fontSize: 14,
  headerHeight: 48,
  rowHeight: 54,
});

const darkAcademyTheme = themeQuartz.withPart(colorSchemeDarkBlue).withParams({
  fontFamily: '"Manrope", system-ui, -apple-system, sans-serif',
  headerFontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  headerFontWeight: 700,
  headerBackgroundColor: '#0F172A',
  headerTextColor: '#F8FAFC',
  backgroundColor: '#111827',
  foregroundColor: '#E2E8F0',
  borderColor: '#1E293B',
  oddRowBackgroundColor: '#0D1322',
  rowHoverColor: '#1E293B',
  accentColor: '#F59E0B',
  borderRadius: 12,
  wrapperBorderRadius: 12,
  fontSize: 14,
  headerHeight: 48,
  rowHeight: 54,
});

interface AcademyDataGridProps<TData extends object> {
  rowData: TData[];
  columnDefs: ColDef<TData>[];
  searchPlaceholder?: string;
  showSearch?: boolean;
  ariaLabel: string;
}

export function AcademyDataGrid<TData extends object>({
  rowData,
  columnDefs,
  searchPlaceholder = 'Search courses, subjects, or tracks...',
  showSearch = true,
  ariaLabel,
}: AcademyDataGridProps<TData>) {
  const [quickFilterText, setQuickFilterText] = useState('');
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {attributes: true, attributeFilter: ['class']});
    return () => observer.disconnect();
  }, []);

  const defaultColDef = useMemo<ColDef<TData>>(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      flex: 1,
      minWidth: 140,
      wrapText: true,
      autoHeight: true,
      cellStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.45',
        paddingTop: '10px',
        paddingBottom: '10px',
      },
    }),
    [],
  );

  const gridOptions = useMemo<GridOptions<TData>>(
    () => ({
      domLayout: 'autoHeight',
      suppressCellFocus: true,
      animateRows: true,
    }),
    [],
  );

  return (
    <div className="space-y-4">
      {showSearch && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={quickFilterText}
              onChange={(e) => setQuickFilterText(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#D41922] dark:focus:border-amber-400"
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click column headers to sort or filter · Powered by AG Grid
          </p>
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 sm:hidden px-1">
        <span>Swipe horizontally to view all columns</span>
        <span aria-hidden="true">⇄</span>
      </div>

      <div
        role="region"
        aria-label={ariaLabel}
        className="w-full rounded-xl overflow-x-auto border border-slate-200 dark:border-slate-800 shadow-2xs"
      >
        <AgGridReact<TData>
          theme={isDark ? darkAcademyTheme : lightAcademyTheme}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
          quickFilterText={quickFilterText}
        />
      </div>
    </div>
  );
}
