import Card from "../ui/Card";

type UserDashboard = {
  
  smsHistory: {
    id: string;
    country: string;
    service: string;
    number: string;
    receivedCode: string;
    timestamp: string;
  }[];
};
const SmsHistory = async() => {
  const data: UserDashboard = await fetchDashboardData();

  return (
    <Card title="SMS History">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-white">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-2">Country</th>
                <th className="p-2">Service</th>
                <th className="p-2">Number</th>
                <th className="p-2">Code</th>
                <th className="p-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {data.smsHistory.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-2 text-gray-400 text-center">
                    No SMS history yet
                  </td>
                </tr>
              ) : (
                data.smsHistory.map((sms) => (
                  <tr key={sms.id} className="border-b border-gray-700">
                    <td className="p-2">{sms.country}</td>
                    <td className="p-2">{sms.service}</td>
                    <td className="p-2">{sms.number}</td>
                    <td className="p-2">{sms.receivedCode}</td>
                    <td className="p-2">{new Date(sms.timestamp).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
  )
}

export default SmsHistory;

async function fetchDashboardData(): Promise<UserDashboard> {
  return {
   
    smsHistory: [
      {
        id: "1",
        country: "US",
        service: "WhatsApp",
        number: "+12025550123",
        receivedCode: "123456",
        timestamp: new Date().toISOString()
      }
    ]
  };
}