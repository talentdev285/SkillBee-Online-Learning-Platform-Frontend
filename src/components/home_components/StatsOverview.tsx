// import { FaBriefcase, FaUsers, FaCheckCircle, FaRocket } from "react-icons/fa";

export default function StatsOverview() {
  const stats = [
    {
      id: 1,
      value: "12K+",
      label: "Active Users",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      value: "300%",
      label: "Growth Rate",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 12.75 6 6 9-13.5"
          />
        </svg>
      ),
      highlight: true,
    },
    {
      id: 3,
      value: "300%",
      label: "Growth Rate",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 18 9 11.25l4.306 4.305a11.164 11.164 0 0 0 5.814 1.704M16.5 18a2.25 2.25 0 0 0 2.25-2.25V6.75"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      value: "5XL",
      label: "Active Users",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.5h.007v.007H3v-.007Zm1.499 0h.007v.007H4.499v-.007Zm.002 4.499h.007v.007H4.501v-.007Zm2.5-4.501h.007v.007H7v-.007Zm1.499 0h.007v.007H8.499v-.007Zm.002 4.499h.007v.007H8.501v-.007Zm2.499-4.501h.007v.007H11v-.007Zm1.5 0h.007v.007h-1.5v-.007Zm.002 4.499h.007v.007h-1.5v-.007ZM12 6.75V1.5h-.75V6H12Zm-2.25 0V1.5h-.75V6H9.75ZM7.5 6.75V1.5h-.75V6H7.5ZM5.25 6.75V1.5h-.75V6H5.25ZM3 6.75V1.5h-.75V6H3Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h.75v.75H9V12Zm2.25 0h.75v.75h-.75V12Zm2.25 0h.75v.75h-.75V12Zm2.25 0h.75v.75h-.75V12Zm.75 0h.75v.75h-.75V12Zm.002 4.499h.007v.007H17.251v-.007Zm-2.5-4.501h.007v.007h-1.5v-.007ZM12 6.75V1.5h-.75V6H12Zm-2.25 0V1.5h-.75V6H9.75ZM7.5 6.75V1.5h-.75V6H7.5ZM5.25 6.75V1.5h-.75V6H5.25ZM3 6.75V1.5h-.75V6H3Z"
          />
        </svg>
      ),
    },
    {
      id: 5,
      value: "50.M+",
      label: "Uptime",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
      ),
    },
    {
      id: 6,
      value: "99.9%",
      label: "Uptime",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 13.5h16.5m-16.5-3h16.5m-16.5-3h16.5m-16.5-3h16.5m-16.5-3h16.5"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.75V1.5h-.75V6H12Zm-2.25 0V1.5h-.75V6H9.75ZM7.5 6.75V1.5h-.75V6H7.5ZM5.25 6.75V1.5h-.75V6H5.25ZM3 6.75V1.5h-.75V6H3Z"
          />
        </svg>
      ),
    },
    {
      id: 7,
      value: "28",
      label: "Awards Won",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 18.75l-4.5-4.5V3.75l4.5 4.5 4.5-4.5v10.5l-4.5 4.5z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-gradient-to-br from-green-50 to-white py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-green-900 leading-tight mb-4">
          Trusted by the Best
        </h2>
        <p className="text-lg sm:text-xl text-green-700 max-w-2xl mx-auto mb-16">
          We're proud to have achieved incredible milestones with our community.
          Our impact is a reflection of our dedication.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 justify-items-center">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center justify-center text-center transition-transform duration-300 hover:scale-105
                ${stat.highlight ? "ring-2 ring-green-500" : ""}
              `}
              style={{ minWidth: "200px", minHeight: "180px" }}
            >
              <div
                className={`flex items-center justify-center size-14 rounded-full mb-4
                  ${
                    stat.highlight
                      ? "bg-green-100 text-green-600"
                      : "bg-green-50 text-green-500"
                  }
                `}
              >
                {stat.icon}
              </div>
              <p className="text-4xl font-bold text-green-900 mb-1">
                {stat.value}
              </p>
              <p className="text-green-700 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
