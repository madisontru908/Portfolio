import { ArrowUpRight, Mail, FileUser } from "lucide-react";

const links = [
  {
    label: "madisontru908@yahoo.com",
    symbol: "email",
    linkRef: "mailto:someone@example.com",
  },
  {
    label: "linkedin",
    symbol: "arrow",
    linkRef: "https://www.linkedin.com/in/madisonwestbrook/",
  },
  {
    label: "github",
    symbol: "arrow",
    linkRef: "https://github.com/madisontru908",
  },
  { label: "resume", symbol: "eye", linkeRef: "" },
];

export default function Contacts() {
  return (
    <div>
      <section className="bg-[#B8B448] min-h-[95vh] flex flex-col justify-center gap-4 align-center md:gap-5 lg:gap-6 xl:gap-7 2xl:gap-8">
        <h1 className="text-[#FFFCF5] font-display text-4xl font-bold text-center md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
          CONTACT
        </h1>
        {links.map((link) => (
          <div
            key={link.label}
            className="mx-4 md:mx-10 bg-[#FFFCF5] rounded-2xl flex flex-row items-center justify-between"
          >
            <h2 className="text-[#F487B2] text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-semibold p-4 pl-4">
              {link.label.toUpperCase()}
            </h2>
            <a
              className="bg-[#F487B2] p-3 mr-4 rounded-full"
              href={link.linkRef}
              target="_blank"
              key={link.label}
            >
              {{
                arrow: (
                  <ArrowUpRight
                    color="#FFFCF5"
                    className="size-4 md:size-5 lg:size-6 xl:size-7 2xl:size-8"
                  />
                ),
                email: (
                  <Mail
                    color="#FFFCF5"
                    className="size-4 md:size-5 lg:size-6 xl:size-7 2xl:size-8"
                  />
                ),
                eye: (
                  <FileUser
                    color="#FFFCF5"
                    className="size-4 md:size-5 lg:size-6 xl:size-7 2xl:size-8"
                  />
                ),
              }[link.symbol] ?? <></>}
            </a>
          </div>
        ))}
      </section>
      <div className="bg-[#333333] min-h-[5vh]" />
    </div>
  );
}
