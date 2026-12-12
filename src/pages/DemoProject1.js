import DashboardDemo from '@/components/DashboardDemo';
import InsightsGrid from '@/components/ProjectInsightGrid';

export default function DemoProject1() {
  return (
    <DashboardDemo
      title="Pizza Sales Analysis"
      description="An interactive Power BI dashboard for pizza sales, built with SQL Server. Explore sales by date, category, and size, or compare best and worst sellers."
      embed="https://app.powerbi.com/view?r=eyJrIjoiODI4ZjZiODAtMjFmOC00OWFmLWJjYmQtNDc0Y2U4ZjYwOWZkIiwidCI6ImZjNDc5MTA4LTQ3ODAtNGNlZC05M2IzLWMzZjUyNDg3OTUzMiIsImMiOjh9&pageName=ReportSection"
    >
      <InsightsGrid />
    </DashboardDemo>
  );
}
