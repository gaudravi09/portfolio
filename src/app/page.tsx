import SidebarPortfolioTemplate from "@/components/ui/sidebar-portfolio-template"
import { resume } from "@/data/resume"

export default function Home() {
  return <SidebarPortfolioTemplate {...resume} />
}
