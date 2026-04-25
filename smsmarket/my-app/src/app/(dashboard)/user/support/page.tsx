'use client';
import { Mail, MessageCircle, Send } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Header from "@/components/Header";

const page = () => {
  return (
    <div className="space-y-6">
      <Header title="Support" />

      {/* Page Title */}
      <p className="text-gray-400 text-sm">
        Need help? Reach out to us through any of the channels below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Email Support */}
        <Card title="Email Support">
          <div className="flex flex-col items-center text-center space-y-4 py-4">
            <Mail className="h-10 w-10 text-indigo-500" />
            <p className="text-gray-400 text-sm">
              Send us an email and we’ll respond within 24 hours.
            </p>
            <Button
              variant="primary"
              fullWidth
              onClick={() => window.open("mailto:support@smsmarket.com")}
            >
              Email Us
            </Button>
          </div>
        </Card>

        {/* WhatsApp Support */}
        <Card title="WhatsApp">
          <div className="flex flex-col items-center text-center space-y-4 py-4">
            <MessageCircle className="h-10 w-10 text-green-500" />
            <p className="text-gray-400 text-sm">
              Chat with us instantly on WhatsApp.
            </p>
            <Button
              variant="success"
              fullWidth
              onClick={() =>
                window.open("https://wa.me/2348123456789", "_blank")
              }
            >
              Chat on WhatsApp
            </Button>
          </div>
        </Card>

        {/* Telegram Support */}
        <Card title="Telegram">
          <div className="flex flex-col items-center text-center space-y-4 py-4">
            <Send className="h-10 w-10 text-blue-400" />
            <p className="text-gray-400 text-sm">
              Message us directly on Telegram.
            </p>
            <Button
              variant="secondary"
              fullWidth
              onClick={() =>
                window.open("https://t.me/smsmarket_support", "_blank")
              }
            >
              Message on Telegram
            </Button>
          </div>
        </Card>

      </div>
    </div>
  );
};

export default page;
