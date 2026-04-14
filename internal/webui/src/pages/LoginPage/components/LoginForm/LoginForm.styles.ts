import { makeStyles } from "tss-react/mui";

export const useLoginFormStyles = makeStyles()(() => ({
  form: {
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    background: "rgba(255, 255, 255, 0.96)",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
  },
  logoWrap: {
    width: "320px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "12px",
  },
}));
