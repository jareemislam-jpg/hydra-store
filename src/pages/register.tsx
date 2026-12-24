import LoginHeader from '../components/login_register_components/loginHeader';
import RegisterBody from '../components/login_register_components/registerBody';

const Register = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 flex-grow">
      <main>
        <section className="flex flex-row justify-center items-center min-h-screen p-4">
          <form className="flex flex-col justify-center px-10 py-10 border-2 border-gray-300 dark:border-gray-700 w-full max-w-[500px] items-center gap-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
            <LoginHeader />
            <RegisterBody />
          </form>
        </section>
      </main>
    </div>
  );
};

export default Register;