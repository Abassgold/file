import React, { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { AlertTriangleIcon, ShieldAlertIcon, X } from "lucide-react";
import axios from "axios";
interface allCountriesV1 {
  ID: number;
  name: string;
  short_name: string;
  cc: string;
  region: string;
}
interface allCountiesV1Services {
  ID: number;
  name: string;
  favourite: number;
}
interface AllCountriesSmsProps {
  countries?: allCountriesV1[];
  services?: allCountiesV1Services[];
}
interface serviceDetails {
  cost: number;
  countryID: number;
  stock: number;
  serviceName: string;
  serviceID: number;
}
interface serviceDetailsResponse {
  ok: boolean;
  serviceDetails: serviceDetails;
}
interface getNumberResponse {
  ok: boolean;
  msg?: string;
}
export const AllCountriesSms = ({ countries, services }: AllCountriesSmsProps) => {
  const [showModal, setShowModal] = useState(false);
  const [searchCountry, setSearchCountry] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<allCountriesV1 | null>(null);

  const [searchService, setSearchService] = useState("");
  const [selectedService, setSelectedService] = useState<serviceDetails | null>(null)
  const filteredCountries = countries?.filter((country) =>
    country.name.toLowerCase().includes(searchCountry.toLowerCase())
  );

  const filteredServices = services?.filter((service) =>
    service.name.toLowerCase().includes(searchService.toLowerCase())
  );
  const getServicePrice = async (service: allCountiesV1Services) => {
    try {
      const { data } = await axios.post<serviceDetailsResponse>('/api/sms/all_v1/services', {
        countryID: selectedCountry?.ID,
        serviceID: service.ID,
        serviceName: service.name
      })
      setSelectedService(data.serviceDetails)
    } catch (error) {
      console.log(error)
    }

  }
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const pollSms = async (info: { activationId: string }) => {
  let isCompleted = false;

  while (!isCompleted) {
    try {
      const { data } = await axios.post("/api/sms/all_v1/check-sms", info);

      console.log("Polling response:", data);

      if (data.status === "completed") {
        isCompleted = true;
        console.log("SMS received:", data.code);
        return data;
      }

      if (data.status === "cancelled") {
        isCompleted = true;
        throw new Error("Activation cancelled");
      }

      await sleep(5000);

    } catch (error) {
      console.error("Polling error:", error);
      throw error;
    }
  }
};

  const getNumber = async() =>{
    try {
    const {data} = await axios.post<getNumberResponse>('/api/sms/all_v1/get-number', selectedService)
    if(!data.ok){

    }
    await pollSms();
    console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
  console.log(selectedService)
  const InstructionModal = () => {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
        <div className="w-full max-w-md bg-gray-900 rounded-xl shadow-lg p-6 space-y-4">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className=" flex items-center gap-2">
              <AlertTriangleIcon className="text-yellow-400" size={22} />
              <h2 className="text-lg font-semibold text-white">
                Before You Proceed
              </h2>
            </div>
            <X onClick={() => setShowModal(false)} size={30} className="cursor-pointer text-red-900 text-4xl font-extrabold" />
          </div>

          {/* Content */}
          <div className="text-sm text-gray-300 space-y-3 leading-relaxed">
            <p>
              To receive your verification SMS, you may need to
              <span className="text-white font-medium"> toggle your VPN </span>
              — either turn it on or off — depending on your network setup.
              We recommend trying both options.
            </p>

            <p>
              If you don’t receive the verification code after purchasing
              a virtual number, you will be
              <span className="text-green-400 font-medium"> refunded automatically</span>.
            </p>

            <div className="flex gap-2 text-yellow-400">
              <ShieldAlertIcon size={18} />
              <p className="text-yellow-400">
                We are not responsible for issues after receiving the code,
                including account bans on WhatsApp, Telegram, or other platforms.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end items-center gap-3 pt-4">
            <Button onClick={() => setShowModal(false)} variant="secondary" fullWidth>
              Cancel
            </Button>
            <Button onClick={getNumber} variant="primary" fullWidth>
              Proceed
            </Button>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="space-y-6">
      {showModal && <InstructionModal />}
      <div>
        <Card title="Buy SMS Number">
          <div className="space-y-4">
            {/* Country Filter */}
            <div>
              <p className="text-sm text-gray-400">Select Country</p>
              {selectedCountry?.ID ? (
                <div
                  className={`p-2 cursor-pointer hover:bg-indigo-500
                      bg-indigo-500 rounded-sm
                    `}
                >
                  <div className="flex justify-between items-center">
                    {selectedCountry.name}
                    <X onClick={() => setSelectedCountry(null)} size={26} className="cursor-pointer text-red-900 text-4xl font-extrabold" />
                  </div>
                </div>
              ) : (
                <div>
                  <input
                    type="text"
                    placeholder="Type to filter countries..."
                    className="w-full p-2 rounded bg-gray-700 text-white mb-2"
                    value={searchCountry}
                    onChange={(e) => setSearchCountry(e.target.value)}
                  />
                  <div className="max-h-40 overflow-y-auto border border-gray-600 rounded bg-gray-700">
                    {filteredCountries?.map((country) => (
                      <div
                        key={country.ID}
                        className={`p-2 cursor-pointer hover:bg-indigo-500 ${selectedCountry === country ? "bg-indigo-500" : ""
                          }`}
                        onClick={() => setSelectedCountry(country)}
                      >
                        {country.name}
                      </div>
                    ))}
                    {filteredCountries?.length === 0 && (
                      <div className="p-2 text-gray-400">No countries found</div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* Service Filter */}
            {
              selectedCountry && <div>
                <div>
                  <p className="text-sm text-gray-400">Select Service</p>
                  {selectedService?.serviceName ? (
                    <div className="p-3 rounded-md bg-indigo-600 text-white">
                      <div className="flex justify-between items-center gap-4">

                        <div className="text-sm">
                          <p className="font-semibold">{selectedService.serviceName}</p>
                          <div className="flex items-center gap-10 text-xs text-indigo-200 mt-1">
                            <p>
                              Stock: {selectedService.stock}
                            </p>
                            <p>
                              Price: ₦{selectedService.cost}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setSelectedService(null)}
                          className="p-1 rounded hover:bg-indigo-500 transition"
                          aria-label="Remove selected service"
                        >
                          <X size={26} className="text-red-900" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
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
                            key={service.ID}
                            className={`p-2 cursor-pointer hover:bg-indigo-500 ${selectedService?.serviceName === service.name ? "bg-indigo-500" : ""
                              }`}
                            onClick={() => getServicePrice(service)}
                          >
                            {service.name}
                          </div>
                        ))}
                        {filteredServices?.length === 0 && (
                          <div className="p-2 text-gray-400">No services found</div>
                        )}
                      </div>
                    </div>
                  )}
                  {selectedService && <div className="mt-4">
                    <Button onClick={() => setShowModal(true)} variant="primary" fullWidth>
                      Get Number
                    </Button>
                  </div>}
                </div>
              </div>
            }
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AllCountriesSms;
