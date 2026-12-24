const TechnicalSpecification: any = (props: any) => {
  return (
    <div className="flex flex-row justify-start gap-8 border-b border-gray-200 dark:border-gray-800 pb-2">
      <span className="text-gray-500 dark:text-gray-400 font-bold">
        {props.title}
      </span>
      <span className="text-black dark:text-white font-bold">
        {props.details}
      </span>
    </div>
  );
};

export default TechnicalSpecification;