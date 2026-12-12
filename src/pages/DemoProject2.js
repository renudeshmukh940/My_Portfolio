import DashboardDemo from '@/components/DashboardDemo';
import InsightsGrid from '@/components/ProjectInsightGrid2';

export default function DemoProject2() {
  return (
    <DashboardDemo
      title="eCommerce Sales Analysis"
      description="A Power BI report built from open order and sales data, cleaned and joined in SQL. Explore revenue, profit, quantity, and purchase patterns by geography and product category."
      embed="https://app.powerbi.com/view?r=eyJrIjoiZGRmNzRkZjUtOGYzOC00MDI3LThhZjktZGVjMTk2ZDc0MzRhIiwidCI6ImZjNDc5MTA4LTQ3ODAtNGNlZC05M2IzLWMzZjUyNDg3OTUzMiIsImMiOjh9"
    >
      <InsightsGrid />
    </DashboardDemo>
  );
}
