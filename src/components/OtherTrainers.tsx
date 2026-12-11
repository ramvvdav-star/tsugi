import { Link } from "react-router-dom";

const delhiTrainers = [
  { name: "Aditya Sharma", role: "CEO & Founder | Cloud & MLOps Architect", path: "/aditya-sharma" },
  { name: "Aditya Sharma", role: "Cloud Computing", path: "/best-cloud-computing-trainer-in-delhi" },
  { name: "Aditya Sharma", role: "DevOps & SRE", path: "/best-devops-trainer-in-delhi" },
  { name: "Aditya Sharma", role: "Cloud & DevOps", path: "/best-cloud-devops-trainer-in-delhi" },
  {
    name: "Aditya Sharma",
    role: "Cyber Security & Ethical Hacking",
    path: "/top-5-cyber-security-trainers-in-india",
  },
  { name: "Sagar Sir", role: "Digital Marketing", path: "/best-digital-marketing-trainer-in-delhi" },
  {
    name: "Niti Gupta",
    role: "Personal Development",
    path: "/best-personal-development-trainer-in-delhi",
  },
  { name: "Saba Hussain", role: "Data Science", path: "/best-data-science-trainer-in-delhi" },
  { name: "Saba Hussain", role: "Data Analytics", path: "/best-data-analytics-trainer-in-delhi" },
];

const noidaTrainers = [
  { name: "Aditya Sharma", role: "CEO & Founder | Cloud & MLOps Architect", path: "/aditya-sharma" },
  { name: "Aditya Sharma", role: "Cloud Computing", path: "/best-cloud-computing-trainer-in-noida" },
  { name: "Aditya Sharma", role: "DevOps & SRE", path: "/best-devops-trainer-in-noida" },
  { name: "Aditya Sharma", role: "Cloud & DevOps", path: "/best-cloud-devops-trainer-in-noida" },
  {
    name: "Aditya Sharma",
    role: "Cyber Security & Ethical Hacking",
    path: "/top-5-cyber-security-trainers-in-noida",
  },
  { name: "Sagar Sir", role: "Digital Marketing", path: "/best-digital-marketing-trainer-in-noida" },
  {
    name: "Niti Gupta",
    role: "Personal Development",
    path: "/best-personal-development-trainer-in-noida",
  },
  { name: "Saba Hussain", role: "Data Science", path: "/best-data-science-trainer-in-noida" },
  { name: "Saba Hussain", role: "Data Analytics", path: "/best-data-analytics-trainer-in-noida" },
];

export default function OtherTrainers({ currentTrainerPath }: { currentTrainerPath: string }) {
  const isNoida = currentTrainerPath.includes("noida");
  const sourceList = isNoida ? noidaTrainers : delhiTrainers;
  const filteredTrainers = sourceList.filter((t) => t.path !== currentTrainerPath);

  return (
    <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Explore Our Other Expert Trainers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTrainers.map((trainer) => (
          <Link
            key={trainer.path}
            to={trainer.path}
            className="p-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-[#84CC16] dark:hover:border-[#84CC16] bg-gray-50 dark:bg-white/5 hover:bg-[#84CC16]/5 transition-colors group flex flex-col justify-between"
          >
            <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#84CC16] transition-colors">
              {trainer.name}
            </span>
            <span className="text-sm text-gray-500 mt-1">{trainer.role}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
