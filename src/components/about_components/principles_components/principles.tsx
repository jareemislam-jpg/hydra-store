const PrinciplesComponent: any = (props: any) => {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-300 dark:border-gray-800 gap-3 transition-colors">
      <span className="flex flex-row justify-center items-center w-[50px] h-[50px] border border-gray-300 dark:border-blue-800/60 bg-blue-100 dark:bg-blue-950/70 p-5 rounded-2xl">
        {props.emoji}
      </span>
      <div className="text-2xl text-black dark:text-white font-bold">{props.text1}</div>
      <div className="text-gray-500 dark:text-gray-400">{props.text2}</div>
    </div>
  );
};

export default PrinciplesComponent;