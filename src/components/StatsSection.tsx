import AnimatedCounter from "./AnimatedCounter";

interface Stat {
  value: number;
  suffix: string;
  label: { en: string; es: string };
}

const stats: Stat[] = [
  {
    value: 95,
    suffix: "+",
    label: { en: "Lighthouse Score", es: "Score Lighthouse" },
  },
  {
    value: 3,
    suffix: "",
    label: { en: "Active Projects", es: "Proyectos Activos" },
  },
  { value: 99, suffix: "%", label: { en: "Uptime", es: "Uptime" } },
  {
    value: 2,
    suffix: "",
    label: { en: "Team Members", es: "Miembros del Equipo" },
  },
];

interface StatsSectionProps {
  locale: "en" | "es";
}

export default function StatsSection({ locale }: StatsSectionProps) {
  return (
    <section className="py-24 bg-neutral-950 border-y border-neutral-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-neutral-400 text-sm md:text-base">
                {stat.label[locale]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
