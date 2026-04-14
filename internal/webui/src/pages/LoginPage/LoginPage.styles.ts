import { makeStyles } from "tss-react/mui";

export const useLoginPageStyles = makeStyles()(() => ({
  root: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: "5px",
    background: "radial-gradient(circle at 10% 10%, #e0e7ff 0%, #f8fafc 40%, #f1f5f9 100%)",
    borderRadius: "18px",
    marginTop: "8vh",
    padding: "48px 32px",
  },
}));
