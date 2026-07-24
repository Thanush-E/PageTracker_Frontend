import { motion } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import TopBar from "../components/TopBar";
import StatsCards from "../components/StatsCards";
import ActivityHeatmap from "../components/ActivityHeatmap";
import RecentLearning from "../components/RecentLearning";
import DomainAnalytics from "../components/DomainAnalytics";
import LearningDNA from "../components/LearningDNA";
import KnowledgeGraph from "../components/KnowledgeGraph";

export default function Dashboard() {
  return (
    <MainLayout>
      <TopBar subtitle="Your learning command center" />
      <div className="page-body">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Dashboard</h1>
          <p>Overview of your learning progress</p>
        </motion.div>

        <StatsCards />

        <div className="dashboard-grid">
          <ActivityHeatmap />
          <RecentLearning />
          <DomainAnalytics />
          <LearningDNA />
          <div className="col-span-2">
            <KnowledgeGraph />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
