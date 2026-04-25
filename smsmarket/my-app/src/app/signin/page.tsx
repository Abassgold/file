"use client";

import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Link from 'next/link';
import { useFormik } from 'formik';
import { findUser, IUser } from '@/types/userTypes';
import { useAppDispatch } from '@/redux/hooks';
import { addUser } from '@/redux/slice/auth';
import axios, { AxiosError } from 'axios';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
const SignIn = () => {
  const [error, setError] = useState('');
  const [show, setShow] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch()
  const router = useRouter();
  const formik = useFormik<IUser>({
    initialValues: {
      email: '',
      password: ''
    },

    onSubmit: async (values: IUser): Promise<findUser | void> => {
      setIsLoading(true);
      try {
        const { data } = await axios.post(`/api/login`, values);

        const res: findUser = data;
        if (res?.ok) {
          dispatch(addUser(res));
          router.push('/user/sms');
          return res;
        }
        setError(res.msg || '');
        return res;
      } catch (error) {
        const err = error as AxiosError;
        console.log(err.message);
        setError("Failed to fetch");
      } finally {
        setIsLoading(false);
      }
    }

  })
  return <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-md w-full space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-white">
          Sign in to your account
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Or{' '}
          <Link href="/signup" className="font-medium text-indigo-400 hover:text-indigo-300">
            create a new account
          </Link>
        </p>
      </div>
      <Card>
        <form className="space-y-6 " onSubmit={formik.handleSubmit}>
          {error && (
            <div className="bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
              {error}
            </div>
          )}
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
            placeholder="you@example.com"
          />
<div className='relative'>
  <Input
            label="Password"
            type={show ? 'text' : "password"}
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
            placeholder="••••••••"
          />
          {show ? <EyeOff className='absolute text-black  top-9 right-2' size={20} onClick={()=>setShow(false)}/> : 
          <Eye className='absolute text-black   top-9 right-2' size={20} onClick={()=>setShow(true)}/>}

</div>
          

          <div>
            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  </div>;
};
export default SignIn;