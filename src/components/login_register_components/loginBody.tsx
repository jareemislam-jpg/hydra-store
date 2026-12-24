import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getAuth } from "firebase/auth";
import { useState } from 'react';
import { app } from '../../hooks/firebase';
import { Navigate } from 'react-router-dom';



const LoginBody = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const logout = () => {
    localStorage.clear();
  }

  logout();

  const handleSubmit = async (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setError("");
    //navigate('/');
    try {
      const auth = getAuth(app);
      const credentianl = await signInWithEmailAndPassword(auth, email, password);
      const token = await credentianl.user.getIdToken();

      localStorage.setItem("token", token);
      localStorage.setItem("userInfo", JSON.stringify({
        uid: credentianl.user.uid,
        email: credentianl.user.email
      }));

      navigate("/");
      if (!localStorage.getItem("token")) {
        
        return <Navigate to="/login" replace/>;
      }
      else
      {
        navigate("/");
      }
    }
    catch(error) {
      setError("Invalid email or password");
      console.log("Login error", error);
    }

    //const response = await fetch("");
  };

  return (
    <>
      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Email" className="font-bold text-gray-500 dark:text-gray-400">
          Email Address *
        </label>
        <input
          type="email"
          id="Email"
          name="Email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@domain.com"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Password" className="font-bold text-gray-500 dark:text-gray-400">
          Password *
        </label>
        <input
          type="password"
          id="Password"
          name="Password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-900 transition-colors w-full h-[50px] rounded-lg text-white font-bold cursor-pointer"
      >
        Login
      </button>

      <div className="flex flex-row gap-1 text-sm">
        <div className="text-gray-500 dark:text-gray-400">Don't have an account?</div>
        <Link
          to="/register"
          className="text-blue-700 dark:text-blue-400 font-bold hover:underline"
        >
          Register Now
        </Link>
      </div>
    </>
  );
};

export default LoginBody;