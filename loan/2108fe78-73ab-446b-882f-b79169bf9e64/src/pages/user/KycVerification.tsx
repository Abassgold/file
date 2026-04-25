import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKyc } from '../../contexts/KycContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Header from '../../components/Header';
import { UploadIcon, CheckIcon } from 'lucide-react';
const KycVerification: React.FC = () => {
  const [idType, setIdType] = useState<'national_id' | 'passport' | 'drivers_license'>('national_id');
  const [idImage, setIdImage] = useState<string | null>(null);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const {
    submitKyc,
    getUserKycStatus
  } = useKyc();
  const navigate = useNavigate();
  const kycStatus = getUserKycStatus();
  // Mock file upload function
  const handleFileUpload = (setter: React.Dispatch<React.SetStateAction<string | null>>) => {
    // In a real app, you would upload the file to a server and get a URL back
    // Here we'll just mock it with a placeholder image
    setter('https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3');
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idImage) {
      return setError('Please upload your ID document');
    }
    try {
      setIsSubmitting(true);
      await submitKyc(idType, idImage, selfieImage || undefined);
      navigate('/user/dashboard');
    } catch (err) {
      setError('Failed to submit KYC verification');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (kycStatus === 'approved') {
    return <div className="space-y-6">
        <Header title="KYC Verification" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-900">
              <CheckIcon className="h-6 w-6 text-green-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              Verification Complete
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Your identity has been verified successfully.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  if (kycStatus === 'pending') {
    return <div className="space-y-6">
        <Header title="KYC Verification" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-900">
              <ClockIcon className="h-6 w-6 text-yellow-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              Verification Pending
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Your verification is being reviewed. This usually takes 1-2
              business days.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  return <div className="space-y-6">
      <Header title="KYC Verification" />
      <Card>
        <form onSubmit={handleSubmit}>
          {error && <div className="mb-4 bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
              {error}
            </div>}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                ID Type
              </label>
              <select value={idType} onChange={e => setIdType(e.target.value as any)} className="bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5">
                <option value="national_id">National ID</option>
                <option value="passport">Passport</option>
                <option value="drivers_license">Driver's License</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Upload ID Document
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  {idImage ? <div>
                      <img src={idImage} alt="ID Document" className="mx-auto h-32 w-auto object-cover rounded" />
                      <p className="text-sm text-gray-400 mt-2">
                        Document uploaded
                      </p>
                    </div> : <div>
                      <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="text-sm text-gray-400 mt-2">
                        Click to upload your ID document
                      </p>
                    </div>}
                  <div className="flex text-sm text-gray-400">
                    <label htmlFor="id-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                      <span className="px-3 py-2 block">Browse Files</span>
                      <input id="id-upload" name="id-upload" type="file" className="sr-only" onChange={() => handleFileUpload(setIdImage)} />
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Upload Selfie (Optional)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  {selfieImage ? <div>
                      <img src={selfieImage} alt="Selfie" className="mx-auto h-32 w-auto object-cover rounded" />
                      <p className="text-sm text-gray-400 mt-2">
                        Selfie uploaded
                      </p>
                    </div> : <div>
                      <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="text-sm text-gray-400 mt-2">
                        Click to upload your selfie
                      </p>
                    </div>}
                  <div className="flex text-sm text-gray-400">
                    <label htmlFor="selfie-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                      <span className="px-3 py-2 block">Browse Files</span>
                      <input id="selfie-upload" name="selfie-upload" type="file" className="sr-only" onChange={() => handleFileUpload(setSelfieImage)} />
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Verification'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>;
};
export default KycVerification;