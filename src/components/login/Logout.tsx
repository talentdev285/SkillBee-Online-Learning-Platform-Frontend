// components/Logout.jsx
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice"; // adjust according to your redux setup

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(logout()); // slice logout action
    navigate("/", { replace: true });
  }, [dispatch, navigate]);

  return null;
};

export default Logout;
