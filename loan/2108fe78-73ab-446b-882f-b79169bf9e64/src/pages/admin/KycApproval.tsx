import React from 'react';
import { useKyc } from '../../contexts/KycContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Header from '../../components/Header';
const KycApproval: React.FC = () => {
  const {
    getPendingKycUsers,
    approveKyc,
    rejectKyc
  } = useKyc();
  const pendingUsers = getPendingKycUsers();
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
  return <div className="space-y-6">
      <Header title="KYC Approval" />
      {pendingUsers.map(user => <Card key={user.id} title={`KYC Verification - ${user.fullName}`}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-400">User Details</p>
                <div className="mt-2 space-y-2">
                  <div>
                    <span className="text-gray-400">Name: </span>
                    <span className="text-white">{user.fullName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Email: </span>
                    <span className="text-white">{user.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Phone: </span>
                    <span className="text-white">{user.phoneNumber}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">ID Type: </span>
                    <span className="text-white capitalize">
                      {user.kycDocuments?.idType.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Submitted: </span>
                    <span className="text-white">
                      {user.kycDocuments?.submittedAt ? new Date(user.kycDocuments.submittedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">ID Document</p>
                {user.kycDocuments?.idImageUrl && <img src={user.kycDocuments.idImageUrl} alt="ID Document" className="mt-2 max-w-full h-auto rounded border border-gray-700" />}
              </div>
            </div>
            {user.kycDocuments?.selfieImageUrl && <div>
                <p className="text-sm text-gray-400">Selfie</p>
                <img src={user.kycDocuments.selfieImageUrl} alt="Selfie" className="mt-2 max-h-48 w-auto rounded border border-gray-700" />
              </div>}
            <div className="flex space-x-4">
              <Button variant="success" onClick={() => approveKyc(user.id)}>
                Approve
              </Button>
              <Button variant="danger" onClick={() => rejectKyc(user.id)}>
                Reject
              </Button>
            </div>
          </div>
        </Card>)}
    </div>;
};
export default KycApproval;