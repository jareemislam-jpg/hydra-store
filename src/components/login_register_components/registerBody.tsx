import { Link, useNavigate } from 'react-router-dom';

const RegisterBody = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <>
      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Name" className="font-bold text-gray-500 dark:text-gray-400">
          Full Name *
        </label>
        <input
          type="text"
          id="Name"
          placeholder="e.g Ayham Jamous"
          name="Name"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Email" className="font-bold text-gray-500 dark:text-gray-400">
          Email Address *
        </label>
        <input
          type="email"
          id="Email"
          name="Email"
          placeholder="name@domain.com"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <div className="flex flex-col justify-start w-full gap-1">
          <label htmlFor="Password" className="font-bold text-gray-500 dark:text-gray-400">
            Password *
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            id="Password"
            name="Password"
            className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        <div className="flex flex-col justify-start w-full gap-1">
          <label htmlFor="confirmPassword" className="font-bold text-gray-500 dark:text-gray-400">
            Confirm *
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            id="confirmPassword"
            name="confirmPassword"
            className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
            required
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        type="submit"
        className="bg-blue-600 hover:bg-blue-900 transition-colors w-full h-[50px] rounded-lg text-white font-bold cursor-pointer"
      >
        Create Account
      </button>

      <div className="flex flex-row gap-1 text-sm">
        <div className="text-gray-500 dark:text-gray-400">Already have an account?</div>
        <Link
          to="/login"
          className="text-blue-700 dark:text-blue-400 font-bold hover:underline"
        >
          Login
        </Link>
      </div>
    </>
  );
};

export default RegisterBody;