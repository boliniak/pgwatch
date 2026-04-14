import { useMemo } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Error } from "components/Error/Error";
import { Loading } from "components/Loading/Loading";
import { PresetFormDialog } from "containers/PresetFormDialog/PresetFormDialog";
import { PresetFormProvider } from "contexts/PresetForm/PresetForm.provider";
import { useGridState } from "hooks/useGridState";
import { usePresets } from "queries/Preset";
import { modernDataGridSx } from "styles/page";
import { usePresetsGridColumns } from "./PresetsGrid.consts";
import { PresetGridRow } from "./PresetsGrid.types";
import { PresetsGridToolbar } from "./components/PresetsGridToolbar/PresetsGridToolbar";

export const PresetsGrid = () => {
  const { data, isLoading, isError, error } = usePresets();

  const columns = usePresetsGridColumns();
  const {
    columnVisibility,
    columnsWithSizing,
    onColumnVisibilityChange,
    onColumnWidthChange,
  } = useGridState("PRESETS_GRID", columns);

  const rows: PresetGridRow[] | [] = useMemo(() => {
    if (data) {
      return Object.keys(data).map((key) => {
        const preset = data[key];
        return {
          Key: key,
          Preset: preset,
        };
      });
    }
    return [];
  }, [data]);

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    const err = error as Error;
    return <Error message={err.message} />;
  }

  return (
    <>
      <PresetFormProvider>
        <DataGrid
          getRowId={(row) => row.Key}
          columns={columnsWithSizing}
          rows={rows}
          pageSizeOptions={[25, 50, 100]}
          slots={{
            toolbar: () => <PresetsGridToolbar />,
          }}
          columnVisibilityModel={columnVisibility}
          onColumnVisibilityModelChange={onColumnVisibilityChange}
          onColumnWidthChange={onColumnWidthChange}
          sx={modernDataGridSx}
        />
        <PresetFormDialog />
      </PresetFormProvider>
    </>
  );
};
