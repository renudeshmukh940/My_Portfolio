import { SiDotnet, SiPython, SiReact } from 'react-icons/si';
import { BrainCircuit, ChartColumn, Database, ScanText, Workflow } from 'lucide-react';
export const skills = [
  { name: 'Python', icon: SiPython, color: '#326daf', matches: /^Python$/i },
  { name: 'n8n', icon: Workflow, color: '#ea5264', matches: /^n8n$/i },
  { name: 'Power BI', icon: ChartColumn, color: '#ce8b04', matches: /^Power\s?BI$/i },
  { name: 'React', icon: SiReact, color: '#008bb5', matches: /React|Next\.?JS/i },
  { name: 'SQL Server', icon: Database, color: '#c34839', matches: /^SQL Server$/i },
  { name: 'OCR', icon: ScanText, color: '#007e69', matches: /OCR/i },
  { name: 'ASP.NET', icon: SiDotnet, color: '#6843cc', matches: /ASP\.NET/i },
  { name: 'LLMs', icon: BrainCircuit, color: '#9853c6', matches: /LLM/i },
];

export function usesSkill(project, skill) {
  const tools = project.stack ?? project.techStack.split(', ');
  return tools.some((tool) => skill.matches.test(tool));
}
