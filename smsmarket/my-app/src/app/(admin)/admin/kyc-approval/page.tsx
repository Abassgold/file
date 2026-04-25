'use client'
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
type kycObjects = {
  user: {
    _id: string;
    fullName: string;
    email: string;
    telephone: string;
  }
  idType: string;
  updatedAt: Date
  idImageUrl: string;
  selfieImageUrl: string;
}
interface kycType {
  kyc: kycObjects[]
}
const KycApproval: React.FC = () => {
  const router = useRouter();
  const [pendingUsers, setPendingUsers] = useState<kycObjects[]>([]);
  const getPendingUsers = async () => {
      try {
        const { data } = await axios.get<kycType>('/api/admin/kyc');
        setPendingUsers(data.kyc);
      } catch (error) {
        const err = error as AxiosError;
        if (err.response?.status === 401) return router.push('/signin');
      }
    }
  const updatedKycStatus = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await axios.post('/api/admin/kyc', {
        id,
        status
      });
      await getPendingUsers();
    } catch (error) {
      const err = error as AxiosError;
      if (err.response?.status === 401) return router.push('/signin');
    }
  }
  useEffect(() => {
    getPendingUsers();
  }, [router])





  if (pendingUsers.length === 0) {
    return <div className="space-y-6">
      <Header title="KYC Approval" />
      <Card>
        <div className="text-center py-8">
          <h3 className="text-lg font-medium text-white">
            No Pending KYC Verifications
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            There are no pending KYC verifications to review at this time.
          </p>
        </div>
      </Card>
    </div>;
  }
  return (
    <div className="space-y-6">
      <Header title="KYC Approval" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingUsers.map((user) => (
          <Card key={user.user._id} title={`KYC - ${user.user.fullName}`}>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">User Info</p>
                <div className="mt-2 text-sm space-y-1">
                  <p className=' capitalize'><span className="text-gray-400">Name: </span>{user.user.fullName}</p>
                  <p><span className="text-gray-400">Email: </span>{user.user.email}</p>
                  <p><span className="text-gray-400">Phone: </span>{user.user.telephone}</p>
                  <p className=' capitalize'><span className="text-gray-400">ID Type: </span>{user.idType}</p>
                  <p>
                    <span className="text-gray-400">Submitted: </span>
                    {new Date(user.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-sm text-gray-400 mb-1">ID Document</p>
                  <img
                    src={user.idImageUrl}
                    alt="ID Document"
                    className="w-full h-40 object-cover rounded border border-gray-700 shadow-sm"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Selfie</p>
                  <img
                    src={user.selfieImageUrl}
                    alt="Selfie"
                    className="w-full h-32 object-cover rounded border border-gray-700 shadow-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="success"
                  onClick={() => updatedKycStatus(user.user._id, 'approved')}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  onClick={() => updatedKycStatus(user.user._id, 'rejected')}
                >
                  Reject
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

};
export default KycApproval;