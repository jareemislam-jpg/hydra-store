import LoginHeader from '../components/login_register_components/loginHeader';
import LoginBody from '../components/login_register_components/loginBody';

const Login: any = () => {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <section className="flex flex-row justify-center items-center min-h-screen p-4">
        <form className="flex flex-col justify-center px-10 py-10 border-2 border-gray-300 dark:border-gray-800 w-full max-w-[500px] items-center gap-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
          <LoginHeader />
          <LoginBody />
        </form>
      </section>
    </main>
  );
};

export default Login;