import { SxProps, Theme } from "@mui/material";
import { makeStyles } from "tss-react/mui";

export const modernDataGridSx: SxProps<Theme> = {
  border: 0,
  backgroundColor: "#ffffff",
  borderRadius: 3,
  boxShadow: "0 12px 40px rgba(15, 23, 42, 0.08)",
  '& .MuiDataGrid-columnHeaders': {
    backgroundColor: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
    fontWeight: 700,
  },
  '& .MuiDataGrid-row': {
    borderBottom: "1px solid #f1f5f9",
  },
  '& .MuiDataGrid-row:hover': {
    backgroundColor: "#f8fafc",
  },
  '& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus': {
    outline: "none",
  },
  '& .MuiDataGrid-footerContainer': {
    borderTop: "1px solid #e2e8f0",
    backgroundColor: "#f8fafc",
  },
};

export const usePageStyles = makeStyles()(() => ({
  root: {
    flex: "1 1 auto",
    minHeight: 0,
  },
  page: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    height: "100%",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 8,
    flexWrap: "wrap",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 700,
    color: "#0f172a",
    margin: 0,
  },
  subtitle: {
    fontSize: "0.925rem",
    color: "#64748b",
    margin: 0,
  },
  contentCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 12,
    boxShadow: "0 12px 40px rgba(15, 23, 42, 0.08)",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    flex: "1 1 auto",
  },
}));
