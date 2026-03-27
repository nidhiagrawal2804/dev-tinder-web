import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import NavBar from "./NavBar";
import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import BASE_URL from "../utils/constants";
import { setUser } from "../utils/userSlice";

const Body = () => {
  const userData = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      if (userData) return;

      const user = await axios.get(BASE_URL + "/profile", {
        withCredentials: true,
      });

      if (user) {
        dispatch(setUser(user.data));
      } else {
        return navigate("/login");
      }

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Body;
