import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashScreen() {
  const navigate = useNavigate();
  const [show, setShow] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setShow(false);
      navigate("/dashboard");
    }, 3000);
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <h1>CABIN</h1>
    </div>
  );
}