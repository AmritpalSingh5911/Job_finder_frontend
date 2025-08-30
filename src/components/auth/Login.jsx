import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
// import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'
import { USER_API_END_POINT } from '@/utils/constant'

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    });
    const { loading,user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                console.log(USER_API_END_POINT);
                
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            console.log(USER_API_END_POINT);
            
            toast.error(error.response.data.message);
        } finally {
            dispatch(setLoading(false));
        }
    }
    useEffect(()=>{
        if(user){
            navigate("/");
        }
    },[])
   return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#f9fafb] via-[#f3f4f6] to-[#e5e7eb]">
    <Navbar />

    <div className="relative flex-1 flex items-center justify-center overflow-hidden">
      {/* Subtle floating blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Login Card */}
      <form
        onSubmit={submitHandler}
        className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8"
      >
        <h1 className="font-extrabold text-3xl text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h1>

        {/* Email */}
        <div className="mb-4">
          <Label className="text-gray-700 font-medium">Email</Label>
          <Input
            type="email"
            value={input.email}
            name="email"
            onChange={changeEventHandler}
            placeholder="name@gmail.com"
            className="mt-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <Label className="text-gray-700 font-medium">Password</Label>
          <Input
            type="password"
            value={input.password}
            name="password"
            onChange={changeEventHandler}
            placeholder="••••••••"
            className="mt-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        {/* Role Selection */}
        <RadioGroup className="flex justify-center gap-6 my-6">
          <div className="flex items-center space-x-2">
            <Input
              type="radio"
              name="role"
              value="student"
              checked={input.role === "student"}
              onChange={changeEventHandler}
              className="cursor-pointer"
            />
            <Label>Student</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Input
              type="radio"
              name="role"
              value="recruiter"
              checked={input.role === "recruiter"}
              onChange={changeEventHandler}
              className="cursor-pointer"
            />
            <Label>Recruiter</Label>
          </div>
        </RadioGroup>

        {/* Submit Button */}
        {loading ? (
          <Button className="w-full my-4 bg-blue-500 hover:bg-blue-600 text-white">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
          </Button>
        ) : (
          <Button
            type="submit"
            className="w-full my-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white font-semibold"
          >
            Login
          </Button>
        )}

        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  </div>
);

}

export default Login