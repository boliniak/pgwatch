import { usePageStyles } from "styles/page";
import { PresetsGrid } from "./components/PresetsGrid/PresetsGrid";

export const PresetsPage = () => {
  const { classes } = usePageStyles();

  return (
    <div className={classes.root}>
      <div className={classes.page}>
        <div className={classes.header}>
          <div>
            <p className={classes.title}>Presets</p>
            <p className={classes.subtitle}>Create reusable metric presets for consistent monitoring profiles.</p>
          </div>
        </div>
        <div className={classes.contentCard}>
          <PresetsGrid />
        </div>
      </div>
    </div>
  );
};
