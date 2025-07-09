export const LoginDescription = () => {
  return (
    <div className="absolute top-1/2 left-2/3 -translate-x-[43.7%] -translate-y-1/2  w-[670px] h-[506px] rounded-xl z-10 bg-green-800 p-12 text-white">
      <div className="h-full flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-6">
          Единая система управления полиграфными исследованиями
        </h2>
        <p className="text-lg mb-8 ">
          Эффективный инструмент для планирования, учёта и анализа результатов
          полиграфных исследований.
        </p>
        <ul className="space-y-4">
          <li className="flex items-start">
            <img src="/calendar.svg" alt="" className="h-6 w-6 mr-8 shrink-0" />
            <span>Единый календарь для всех ролей</span>
          </li>
          <li className="flex items-start">
            <img src="/copy.svg" alt="" className="h-6 w-6 mr-8 shrink-0" />
            <span>Управление кандидатами и записями по слотам</span>
          </li>
          <li className="flex items-start">
            <img
              src="/refresh-cw.svg"
              alt=""
              className="h-6 w-6 mr-8 shrink-0"
            />

            <span>Все необходимые роли для полного цикла</span>
          </li>
          <li className="flex items-start">
            <img src="/edit.svg" alt="" className="h-6 w-6 mr-8 shrink-0" />

            <span>Учёт результатов и заключений</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
