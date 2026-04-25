'use client';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { useFormik } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { findUser } from '@/types/userTypes';
import { Eye, EyeOff } from 'lucide-react';

interface IUser {
  fullName: string;
  email: string;
  telephone: string;
  password: string;
  confirmPassword: string;
}

const SignUp = () => {
  const [error, setError] = useState('');
  const [show, setShow] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const formik = useFormik<IUser>({
    initialValues: {
      fullName: '',
      email: '',
      telephone: '',
      password: '',
      confirmPassword: ''
    },
    onSubmit: async (values) => {
      setIsLoading(true);
      setError('');

      if (values.password !== values.confirmPassword) {
        setError("Passwords do not match");
        setIsLoading(false);
        return;
      }

      try {
        const { data } = await axios.post(`/api/register`, values);
        const res: findUser = data;
        if (res.ok) {
          router.push('/signin');
        } else {
          setError(data?.msg || 'Signup failed');
        }
      } catch (error) {
        const err = error as AxiosError;
        console.log('the error message is:', err.message);
        setError("Failed to signup");
      } finally {
        setIsLoading(false);
      }
    }
  });

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Create your account</h2>
          <p className="mt-2 text-sm text-gray-400">
            Or{' '}
            <Link href="/signin" className="font-medium text-indigo-400 hover:text-indigo-300">
              sign in to your account
            </Link>
          </p>
        </div>

        <Card>
          <form className="space-y-6" onSubmit={formik.handleSubmit}>
            {error && <div className="bg-red-900/50 text-red-300 p-3 rounded-md text-sm">{error}</div>}

            <Input label="Full Name" type="text" {...formik.getFieldProps('fullName')} required placeholder="John Doe" />
            <Input label="Email Address" type="email" {...formik.getFieldProps('email')} required placeholder="you@example.com" />
            <Input label="Phone Number" type="tel" {...formik.getFieldProps('telephone')} required placeholder="+1234567890" />
            <div className=' relative'>
              <Input label="Password" type={show ? 'text' : "password"} {...formik.getFieldProps('password')} required placeholder="••••••••" />
              {show ? <EyeOff className='absolute text-black  top-9 right-2' size={20} onClick={() => setShow(false)} /> :
                <Eye className='absolute text-black   top-9 right-2' size={20} onClick={() => setShow(true)} />}
            </div>
            <div className='relative'>
              <Input label="Confirm Password" type={show ? 'text' : "password"} {...formik.getFieldProps('confirmPassword')} required placeholder="••••••••" />
              {show ? <EyeOff className='absolute text-black  top-9 right-2' size={20} onClick={() => setShow(false)} /> :
                <Eye className='absolute text-black   top-9 right-2' size={20} onClick={() => setShow(true)} />}
            </div>

            <div>
              <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Sign Up'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;
