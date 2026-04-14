import { usePageStyles } from "styles/page";
import { MetricsGrid } from "./components/MetricsGrid/MetricsGrid";

export const MetricsPage = () => {
  const { classes } = usePageStyles();

  return (
    <div className={classes.root}>
      <div className={classes.page}>
        <div className={classes.header}>
          <div>
            <p className={classes.title}>Metrics</p>
            <p className={classes.subtitle}>Review and tune metric definitions collected by pgwatch.</p>
          </div>
        </div>
        <div className={classes.contentCard}>
          <MetricsGrid />
        </div>
      </div>
    </div>
  );
};
