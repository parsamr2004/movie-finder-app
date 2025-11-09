import { NavLink } from "react-router";
import { mobileNavigation } from "../const/navigation";

const MobileNavigation = () => {
  return (
    <section className="lg:hidden fixed bottom-0 w-full bg-black/60 backdrop-blur-md border-t border-white/10 z-40">
      <div className="flex items-center justify-around h-14 text-sm text-neutral-300">
        {mobileNavigation.map(({ href, label, icon: Icon }, index) => (
          <NavLink
            key={label + "mobilenavigation" + index}
            to={href}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 transition-all duration-200 ${
                isActive ? "text-white" : "hover:text-neutral-100"
              }`
            }
          >
            <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true"></Icon>
            <span className="text-[12px]">{label}</span>
          </NavLink>
        ))}
      </div>
    </section>
  );
};

export default MobileNavigation;
