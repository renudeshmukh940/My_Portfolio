import DashboardDemo from '@/components/DashboardDemo';
import InsightsGrid from '@/components/ProjectInsightGrid3';

export default function DemoProject3() {
  return (
    <DashboardDemo
      title="Zomato Business Analysis"
      description="An analysis of Indian food sales using SQL and Power BI. Explore orders, restaurant and menu data, and regional trends through the interactive dashboard."
      embed="https://app.powerbi.com/view?r=eyJrIjoiNzA5ZDFjNDMtNDRiMy00NzU1LWE3YjEtOWY2Njc4NjUxNTAwIiwidCI6ImZjNDc5MTA4LTQ3ODAtNGNlZC05M2IzLWMzZjUyNDg3OTUzMiIsImMiOjh9&pageName=ReportSection"
    >
      <InsightsGrid />
    </DashboardDemo>
  );
}
