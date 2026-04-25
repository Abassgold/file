"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import UsaSms from "@/components/sms/usamsms/UsaSms";
import AllCountriesSms from "@/components/sms/allCountriesms/AllCountriesSms";
import axios from "axios";
interface ServiceInfo {
    name: string;
    count: number;
    cost: string;
    ltrPrice: string;
    repeatable: boolean;
  }
 
  interface allCountriesV1  {
    ID: number;
    name: string;
    short_name: string;
    cc: string;
    region: string;
  }
interface fetchCountriesV1 {
  ok: boolean;
  data: allCountriesV1[];
}
 interface allCountiesV1Services{ 
    ID: number; 
    name: string; 
    favourite: number;
  }
  interface fetchCountriesV1Services {
  ok: boolean;
  data: allCountiesV1Services[];
}
interface UsaPriceResponse {
  ok: boolean;
  msg?: string;
  servicesArray: ServiceInfo[];
}
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<"usa" | "all">("all");
  const [usaPrice, setUsaPrice] = useState<ServiceInfo[] | undefined>(undefined)
  const [allCountiesV1, setAllCountriesV1] = useState<allCountriesV1[]>([]) 
  const [allCountiesV1Services, setAllCountriesV1Services] = useState<allCountiesV1Services[]>([]) 
  useEffect(() => {
    const fetchUsaPrice = async () => {
      const {data} = await axios.get<UsaPriceResponse>('/api/sms/usa')
      setUsaPrice(data.servicesArray)
    }
    const fetchAllCountriesV1 = async () => {
      const {data} = await axios.get<fetchCountriesV1>('/api/sms/all_v1')
      console.log(data.data)
      setAllCountriesV1(data.data)
    }
     const fetchAllCountriesV1Services = async () => {
      const {data} = await axios.get<fetchCountriesV1Services>('/api/sms/all_v1/services')
      console.log(data.data)
      setAllCountriesV1Services(data.data)
    }
    fetchUsaPrice();
    fetchAllCountriesV1();
    fetchAllCountriesV1Services();
  }, [])
  return (
    <div className="space-y-6">
      <Header title="Get Sms" isUser />
      <div className="flex space-x-4 justify-center">
       <button
  onClick={() => setActiveTab("usa")}
  className={`px-4 py-2 rounded ${
    activeTab === "usa" ? "bg-indigo-500 text-white" : "bg-gray-700 text-gray-300"
  }`}
>
  USA Numbers
</button>

        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded ${activeTab === "all" ? "bg-indigo-500 text-white" : "bg-gray-700 text-gray-300"
            }`}
        >
          All Countries
        </button>
      </div>

      {/* Render the component based on active tab */}
      <div>
        {activeTab === "usa" ? <UsaSms service={usaPrice || undefined}/> : <AllCountriesSms countries={allCountiesV1} services={allCountiesV1Services}/>}
      </div>
    </div>
  );
};

export default Dashboard;
