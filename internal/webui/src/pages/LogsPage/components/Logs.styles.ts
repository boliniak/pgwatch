import { makeStyles } from "tss-react/mui";

export const useLogsStyles = makeStyles()(() => ({
  root: {
    background: "radial-gradient(circle at top, #111827, #020617)",
    borderRadius: 12,
    flexGrow: 1,
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  grid: {
    color: "#e2e8f0",
    position: "absolute",
    inset: "1em",
    overflowY: "auto",
    overflowX: "hidden",
    wordWrap: "break-word",
    whiteSpace: "pre-wrap",
    fontSize: "13px",
    margin: 0,
  },
  log: {
    margin: "0 0 0.5em",
  },
}));
