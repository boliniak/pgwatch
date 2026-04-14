import { usePageStyles } from "styles/page";
import { SourcesGrid } from "./components/SourcesGrid/SourcesGrid";

export const SourcesPage = () => {
  const { classes } = usePageStyles();

  return (
    <div className={classes.root}>
      <div className={classes.page}>
        <div className={classes.header}>
          <div>
            <p className={classes.title}>Sources</p>
            <p className={classes.subtitle}>Manage monitored databases and connection settings.</p>
          </div>
        </div>
        <div className={classes.contentCard}>
          <SourcesGrid />
        </div>
      </div>
    </div>
  );
};
