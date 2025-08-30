import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
   return (
  <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
    <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-6">
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          Job<span className="text-[#F83002]">Finder</span>
        </h1>
      </div>

      {/* Menu */}
      <div className="flex items-center gap-10">
        <ul className="flex font-medium items-center gap-6 text-gray-700">
          {user && user.role === "recruiter" ? (
            <>
              <li>
                <Link
                  to="/admin/companies"
                  className="hover:text-[#6A38C2] transition-colors"
                >
                  Companies
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/jobs"
                  className="hover:text-[#6A38C2] transition-colors"
                >
                  Jobs
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/"
                  className="hover:text-[#6A38C2] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/jobs"
                  className="hover:text-[#6A38C2] transition-colors"
                >
                  Jobs
                </Link>
              </li>
              <li>
                <Link
                  to="/browse"
                  className="hover:text-[#6A38C2] transition-colors"
                >
                  Browse
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Auth */}
        {!user ? (
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button
                variant="outline"
                className="rounded-full border-gray-300 hover:border-[#6A38C2] hover:text-[#6A38C2] transition-all"
              >
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-all px-5">
                Signup
              </Button>
            </Link>
          </div>
        ) : (
          <Popover>
            <PopoverTrigger asChild>
              <Avatar className="cursor-pointer ring-2 ring-[#6A38C2]/30 hover:ring-[#6A38C2]/60 transition">
                <AvatarImage
                  src={user?.profile?.profilePhoto}
                  alt="@shadcn"
                />
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className="w-80 rounded-xl shadow-lg border border-gray-200">
              <div>
                {/* Profile */}
                <div className="flex gap-3 items-center pb-3 border-b border-gray-100">
                  <Avatar>
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt="@shadcn"
                    />
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{user?.fullname}</h4>
                    <p className="text-sm text-muted-foreground">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="flex flex-col mt-3 text-gray-700 gap-2">
                  {user && user.role === "student" && (
                    <div className="flex items-center gap-2 cursor-pointer hover:text-[#6A38C2] transition-colors">
                      <User2 className="w-4 h-4" />
                      <Link to="/profile">
                        <Button variant="link" className="p-0 text-sm">
                          View Profile
                        </Button>
                      </Link>
                    </div>
                  )}

                  <div className="flex items-center gap-2 cursor-pointer hover:text-red-600 transition-colors">
                    <LogOut className="w-4 h-4" />
                    <Button
                      onClick={logoutHandler}
                      variant="link"
                      className="p-0 text-sm"
                    >
                      Logout
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </div>
  </div>
);

}

export default Navbar