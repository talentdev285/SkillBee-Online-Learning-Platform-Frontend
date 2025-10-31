import RegisterComponent from "../components/login/RegisterComponent";
import RegisterHeading from "../components/login/RegisterHeading";
import Seo from "../components/common/Seo";
const Register = () => {
  return (
    // Use the main background color for the entire page
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-bg-main">
      <Seo
        title="Create New Account"
        description="Online Learning platform in Bangladesh with provide AI services."
      />
      {/* Left Half (Heading) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
        <RegisterHeading />
      </div>

      {/* Right Half (Form): The form component itself now has the white card background */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-8">
        <RegisterComponent />
      </div>
    </div>
  );
};

export default Register;
