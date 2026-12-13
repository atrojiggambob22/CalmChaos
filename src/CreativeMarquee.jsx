
import { useEffect, useRef } from "react";
import { PiStarFourFill } from "react-icons/pi";
import { motion } from "motion/react";
import { ease, view } from "./motion";

const creativeServices = [
    "Illustration",
    "Frontend Development",
    "Art Direction",
    "Editorial",
    "Creative Web",
    "Character Art"
];

function CreativeMarquee() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return undefined;

        if (!("IntersectionObserver" in window)) {
            section.classList.add("is-visible");
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => section.classList.toggle("is-visible", entry.isIntersecting),
            { rootMargin: "100px 0px" },
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <motion.section
            ref={sectionRef}
            className="firstslide"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={view}
            transition={{ duration: 1, ease }}
        >

            <div className="marquee-track">

                {[1, 2].map((group) => (
                    <ul
                        className="marquee-content"
                        key={group}
                        aria-hidden={group === 2}
                    >
                        {creativeServices.map((service, index) => (
                            <li key={index}>
                                <PiStarFourFill className="marquee-icon" />
                                <span>{service}</span>
                            </li>
                        ))}
                    </ul>
                ))}

            </div>

        </motion.section>
    );
}

export default CreativeMarquee;
