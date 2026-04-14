import AddIcon from "@mui/icons-material/Add";
import { Box, Button } from "@mui/material";
import { GridToolbarColumnsButton, GridToolbarContainer, GridToolbarFilterButton } from "@mui/x-data-grid";

type Props = {
  onNewClick: () => void;
  children?: React.ReactNode;
};

export const GridToolbar = (props: Props) => {
  const { onNewClick, children } = props;

  return (
    <GridToolbarContainer>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          py: 1,
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", gap: 1 }}>
          <GridToolbarColumnsButton slotProps={{ button: { size: "small", variant: "outlined" } }} />
          <GridToolbarFilterButton slotProps={{ button: { size: "small", variant: "outlined" } }} />
        </Box>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {children}
          <Button startIcon={<AddIcon />} variant="contained" onClick={onNewClick}>
            New
          </Button>
        </Box>
      </Box>
    </GridToolbarContainer>
  );
};
