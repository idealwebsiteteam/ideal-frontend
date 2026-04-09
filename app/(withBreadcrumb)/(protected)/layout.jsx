'use client'
import { routeUrl } from '@/redux/loginDetails/authSlice';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
const layout = ({ children }) => {

  // const { token, routeData } = useSelector(state => state?.auth)
  // console.log("token", token)
  const dispatch = useDispatch()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('authState') ? JSON.parse(localStorage.getItem('authState'))?.token : null

    if (!token) {
      dispatch(routeUrl(pathname))
      localStorage.setItem('tabKey', '1')
      router.push('/signin')
    }
  }, [])

  return children
}

export default layout
