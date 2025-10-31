import TestComponent from "../../components/dashboard/TestComponent";
import Seo from "../../components/common/Seo";

const Dashboard = () => {
  return (
    <div>
      <Seo title="Dashbourd" description="you will find details dashbourd." />
      <TestComponent />
    </div>
  );
};

export default Dashboard;
