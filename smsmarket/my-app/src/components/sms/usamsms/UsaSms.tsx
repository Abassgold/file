import React, { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";



interface ServiceInfo {
    name: string;
    count: number;
    cost: string;
    ltrPrice: string;
    repeatable: boolean;
  }
  type servicePrice = {
    service: ServiceInfo[] | undefined;
  }
export const UsaSms = ({service}: servicePrice) => {
  const [searchService, setSearchService] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const filteredServices = service?.filter((service) =>
    service.name.toLowerCase().includes(searchService.toLowerCase())
  );
  return (
    <div className="space-y-6">
      <div>
        <Card title="Buy USA SMS Number">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400">Select Service</p>
              <input
                type="text"
                placeholder="Type to filter services..."
                className="w-full p-2 rounded bg-gray-700 text-white mb-2"
                value={searchService}
                onChange={(e) => setSearchService(e.target.value)}
              />
              <div className="max-h-40 overflow-y-auto border border-gray-600 rounded bg-gray-700">
                {filteredServices?.map((service) => (
                  <div
                    key={service.name}
                    className={`p-2 cursor-pointer hover:bg-indigo-500 ${
                      selectedService === service.name ? "bg-indigo-500" : ""
                    }`}
                    onClick={() => setSelectedService(service.name)}
                  >
                    {service.name}
                  </div>
                ))}
                {filteredServices?.length === 0 && (
                  <div className="p-2 text-gray-400">No services found</div>
                )}
              </div>
            </div>

            <Button variant="primary" fullWidth>
              Get Number
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UsaSms;
