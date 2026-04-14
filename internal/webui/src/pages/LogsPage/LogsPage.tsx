import { usePageStyles } from "styles/page";
import { Logs } from "./components/Logs";

export const LogsPage = () => {
  const { classes } = usePageStyles();

  return (
    <div className={classes.root}>
      <div className={classes.page}>
        <div className={classes.header}>
          <div>
            <p className={classes.title}>Logs</p>
            <p className={classes.subtitle}>Live stream of pgwatch events and runtime diagnostics.</p>
          </div>
        </div>
        <div className={classes.contentCard}>
          <Logs />
        </div>
      </div>
    </div>
  );
};
