import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Header from "@/components/Header";

const Profile = () => {
  return (
    <div className="space-y-6">
      <Header title="Profile" />
      {/* Profile Card */}
      <Card title="Personal Information">
        <div className="flex flex-col items-center space-y-4 py-6">

          {/* Avatar */}
          <div className="h-20 w-20 rounded-full bg-indigo-600 flex items-center justify-center text-xl font-bold text-white">
            AA
          </div>

          {/* User Info */}
          <div className="text-center">
            <h2 className="text-lg font-semibold text-white">
              Azeez Abass
            </h2>
            <p className="text-sm text-gray-400">
              azeezabass@email.com
            </p>
          </div>

        </div>
      </Card>

      {/* Account Details */}
      <Card title="Account Details">
        <div className="space-y-4">

          <div>
            <label className="text-sm text-gray-400">Phone Number</label>
            <input
              disabled
              value="+234 812 345 6789"
              className="w-full mt-1 bg-gray-700 text-white rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Account Status</label>
            <input
              disabled
              value="Verified"
              className="w-full mt-1 bg-gray-700 text-green-400 rounded-md px-3 py-2 text-sm"
            />
          </div>

        </div>
      </Card>

      {/* Security */}
      <Card title="Security">
        <div className="space-y-3">
          <Button variant="secondary" fullWidth>
            Change Password
          </Button>
          <Button variant="danger" fullWidth>
            Logout
          </Button>
        </div>
      </Card>

    </div>
  );
};

export default Profile;
