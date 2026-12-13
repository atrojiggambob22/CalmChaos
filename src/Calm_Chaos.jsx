import { useEffect, useState } from "react"
import "./Choas.css"
import { FaBars, FaInstagram } from "react-icons/fa"
// import { FaReact, FaHtml5, FaCss3Alt, FaGithub, FaInstagram, FaBehance } from "react-icons/fa";
// import { SiTailwindcss, SiBootstrap } from "react-icons/si";
// import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
// import { HiSparkles } from "react-icons/hi";
import { MdMail } from "react-icons/md"
import { BsArrowRightCircle, BsArrowUpRightCircle, BsInstagram, BsTiktok } from "react-icons/bs"
import { DiGithub } from "react-icons/di"
import { FiArrowUpRight } from "react-icons/fi"
import CreativeMarquee from "./CreativeMarquee"
import ArtworkGallery from "./ArtworkGallery"
import PortfolioImage from "./PortfolioImage"
import { getArtworkPreview } from "./artworkSources"

import { motion } from "motion/react"
import { ease, view, SplitText, WordReveal } from "./motion"

const fadeIn = (delay = 0) => ({
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: view,
    transition: { duration: 0.9, ease, delay },
})
const riseIn = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: view,
    transition: {
        opacity: { duration: 0.9, ease, delay },
        y: { duration: 1.1, ease, delay },
    },
})
const slideIn = (x, delay = 0) => ({
    initial: { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    viewport: view,
    transition: {
        opacity: { duration: 0.9, ease, delay },
        x: { duration: 1.1, ease, delay },
    },
})
const drawLine = (delay = 0, originX = 0) => ({
    initial: { scaleX: 0, originX },
    whileInView: { scaleX: 1, originX },
    viewport: view,
    transition: { duration: 1.2, ease, delay },
})
const staggerChildren = (gap, delay = 0) => ({
    hidden: {},
    show: { transition: { delayChildren: delay, staggerChildren: gap } },
})
const trackCard = {
    hidden: { opacity: 0, y: 80 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            opacity: { duration: 0.9, ease },
            y: { duration: 1.1, ease },
        },
    },
}
const trackRow = {
    hidden: { opacity: 0, x: -20 },
    show: {
        opacity: 1,
        x: 0,
        transition: {
            opacity: { duration: 0.9, ease },
            x: { duration: 1.1, ease },
        },
    },
}

const remaPreview = getArtworkPreview("NewRema", "png")
const featuredPreview = getArtworkPreview("IMG_4679")
const serviceTracks = [
    {
        label: "Track A",
        number: "01",
        theme: "light",
        title: "Illustration",
        blurb: "Illustration with a point of view, made to be kept.",
        price: "₦15,000",
        action: "Commission a piece",
        rows: [
            { title: "Portrait commissions", description: "Personal portraits shaped around your story." },
            { title: "Character & editorial art", description: "Expressive characters and publication-ready visuals." },
            { title: "Art direction", description: "A clear visual language from concept to finish." },
            { title: "Brand artwork & prints", description: "Distinctive artwork made to live beyond the screen." },
        ],
    },
    {
        label: "Track B",
        number: "02",
        theme: "inverted",
        title: "Web & Development",
        blurb: "Distinctive digital experiences, thoughtfully brought to life.",
        price: "₦15,000",
        action: "Start a build",
        rows: [
            { title: "Portfolio & creative websites", description: "A polished home for your work and ideas." },
            { title: "Brand & product sites", description: "Digital storefronts built around your audience." },
            { title: "Frontend builds in React", description: "Responsive interfaces, carefully built in React." },
            { title: "Illustration-led web design", description: "Custom art and interaction, made to work together." },
        ],
    },
]

export default function Calm_Chaos ()
{
    const [scrolled, setScrolled] = useState(false)
    const [docked, setDocked] = useState(false)
    const [hasDocked, setHasDocked] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const closeMobileMenu = () => setMobileMenuOpen(false)

    useEffect(() => {
        const updateScrolled = () => setScrolled(window.scrollY > 80)

        updateScrolled()
        window.addEventListener("scroll", updateScrolled, { passive: true })
        return () => window.removeEventListener("scroll", updateScrolled)
    }, [])

    useEffect(() => {
        if (!mobileMenuOpen) return undefined

        const closeOnOutsideTap = (event) => {
            if (event.target instanceof Element && event.target.closest(".NavMobileMenu, .NavMenuToggle")) {
                return
            }
            setMobileMenuOpen(false)
        }

        document.addEventListener("pointerdown", closeOnOutsideTap)
        return () => document.removeEventListener("pointerdown", closeOnOutsideTap)
    }, [mobileMenuOpen])

    useEffect(() => {
        const contact = document.getElementById("contact")
        if (!contact) return undefined

        const observer = new IntersectionObserver(
            ([entry]) => {
                const shouldDock = entry.isIntersecting && window.innerWidth > 900
                setDocked(shouldDock)
                if (shouldDock) setHasDocked(true)
            },
            { rootMargin: "0px 0px -30% 0px" },
        )

        observer.observe(contact)
        return () => observer.disconnect()
    }, [])

    return(
        <>
    <div className="TTOpNAv">

        <nav className={[scrolled && "scrolled", docked && "docked", hasDocked && "has-docked"].filter(Boolean).join(" ")}>
            <div className="NavIdentity">
                <div
                    className="NavBrand"
                    aria-hidden={scrolled}
                    tabIndex={scrolled ? -1 : undefined}
                >
                    Calm Chaos
                </div>
                <a
                    className="NavInstagram"
                    href="https://www.instagram.com/choatic_calmness?knvt=MWRkaXp2dGhvNG0xZg%3D%3D&utm_source=qr"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    aria-hidden={!scrolled}
                    tabIndex={scrolled ? 0 : -1}
                >
                    <FaInstagram size={16} />
                    <span>@calm.chaos</span>
                </a>
            </div>
            <div className="NavSub">
                <a href="#worksss">

                <p>Work</p>
                </a>
                <a href="
                #secondSection">

                <p>Dev</p>
                </a>
                <a href="#babanla">

                <p>About</p>
                </a>
                <a href="#Tracks">

                <p>Services</p>
                </a>
                <button>Book a call</button>
            
            </div>
            <div className="NavLocation">RIVERS. NG</div>
            <button
                className="NavMenuToggle"
                type="button"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileMenuOpen((open) => !open)}
            >
                <span className="NavMenuText">Menu</span>
                <FaBars className="NavMenuIcon" aria-hidden="true" />
            </button>
            <div className="NavMobileMenu" id="mobile-menu" hidden={!mobileMenuOpen}>
                <a href="#worksss" onClick={closeMobileMenu}>Work</a>
                <a href="#secondSection" onClick={closeMobileMenu}>Dev</a>
                <a href="#babanla" onClick={closeMobileMenu}>About</a>
                <a href="#Tracks" onClick={closeMobileMenu}>Services</a>
                <a href="#contact" onClick={closeMobileMenu}>Book a call</a>
            </div>
        </nav>
    </div>

        <section className="firstSection">
            <div className="underfirstSection">
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, ease, delay: 0.3 }}
                >ILLUSTRATOR + FRONT-END DEVELOPER</motion.p>
                <motion.hr
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1, originX: 0 }}
                    transition={{ duration: 1.2, ease, delay: 0.4 }}
                />
            </div>
            <div className="wordmark">
               <span className="wordmark-calm" aria-label="Calm">{ "Calm".split("").map((letter, index) => (
                    <motion.span
                        key={index}
                        aria-hidden="true"
                        style={{ display: "inline-block" }}
                        initial={{ opacity: 0, y: "40%" }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.6 + index * 0.09 }}
                    >{letter}</motion.span>
                ))}</span> <span className="wordmark-image-wrap">
                    <PortfolioImage
                        {...remaPreview}
                        width={8100}
                        height={6480}
                        alt=""
                        priority
                        sizes="(max-width: 600px) 35vw, 45vw"
                        className="heroImgReveal wordmark-image"
                    />
                    </span> <span className="wordmark-chaos" aria-label="Chaos">{ "Chaos".split("").map((letter, index) => (
                    <motion.span
                        key={index}
                        aria-hidden="true"
                        style={{ display: "inline-block" }}
                        initial={{ opacity: 0, y: "70%", rotate: -12, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 140, damping: 11, delay: 1.4 + index * 0.07 }}
                    >{letter}</motion.span>
                ))}</span>
            </div>

            
        </section>

        
<section className="hero">

    <div className="hero-left">

        <motion.div className="eyebrow" {...slideIn(-40)}>
            <span></span>
            CREATIVE DEVELOPER & DIGITAL ARTIST
        </motion.div>

        <h1>
            <SplitText text="Ideas become" delay={0.2} />
            <br />
            <span className="accent"><SplitText text="visual" mode="chaos" delay={0.6} /></span>{" "}
            <SplitText text="stories." delay={0.9} />
        </h1>

        <motion.p className="hero-desc" {...riseIn(0.4)}>
            Hi, I'm Mathias. I blend illustration and frontend
            development to create thoughtful visuals and
            digital experiences that leave an impression.
        </motion.p>

        <div className="hero-buttons">
            <motion.a href="#contact" className="primary-btn" {...riseIn(0.6)}>
                Let's work together ↗
            </motion.a>

            <motion.a href="#work" className="secondary-btn" {...riseIn(0.74)}>
                Explore my work
            </motion.a>
        </div>

        <motion.div className="availability" {...fadeIn(0.9)}>
            <span className="available-dot"></span>
            Available for selected projects
        </motion.div>

    </div>

    <div className="hero-right">

        <div className="art-label">
            <motion.span {...slideIn(40, 0.8)}>SELECTED ARTWORK</motion.span>
            <motion.span {...slideIn(40, 0.94)}>2026 — 01</motion.span>
        </div>

        <motion.div
            className="artwork-frame"
            initial={{ clipPath: "inset(0 0 100% 0 round 4px)" }}
            whileInView={{ clipPath: "inset(0 0 0 0 round 4px)" }}
            viewport={view}
            transition={{ duration: 1.5, ease, delay: 1.1 }}
        >
            <PortfolioImage
                {...featuredPreview}
                width={6480}
                height={8100}
                alt="Featured digital illustration by Mathias"
                priority
                sizes="(max-width: 850px) 86vw, 480px"
                motionProps={{
                    initial: { scale: 1.08 },
                    whileInView: { scale: 1 },
                    whileHover: { scale: 1.04 },
                    viewport: view,
                    transition: { duration: 1.5, ease, delay: 1.1 },
                }}
            />
        </motion.div>

        <motion.p className="art-caption" {...fadeIn(2.8)}>
            A little chaos. A lot of creativity.
        </motion.p>

    </div>

</section>

        <section style={{}}>
            
        <CreativeMarquee/>
        </section>

        <section style={{margin:"0 10%"}} id="worksss">
            <div>
                <motion.p className="work-label" {...slideIn(-40)}>SELECTED WORK / ILLUSTRATION</motion.p>
                <h3 className="work-heading">
                    <SplitText text="Five rooms," delay={0.2} />{" "}
                    <span style={{opacity:'0.6'}}><SplitText text="one feeling." delay={0.6} /></span>
                </h3>
                <motion.p className="work-description" {...riseIn(0.7)}>A rotating selection of personal and commissioned illustration </motion.p>
            </div>

            <ArtworkGallery />
        </section>

        <section className="secondSection" id="secondSection">

            <div style={{margin:"5% 0"}}>
                <div style={{
                    position:"relative",top:"0px"
                }}>

                <motion.p className="code-label" {...slideIn(-40)}>SELECTED WORKS / CODE </motion.p>
                <h3 className="code-heading">
                    <SplitText text="Built with" delay={0.2} />{" "}
                    <span style={{color:"#ff4b2b",}}><SplitText text="care" mode="chaos" delay={0.55} /></span>{" "}
                    <SplitText text="shipped with taste" delay={0.85} />
                </h3>
                </div>
                <motion.p className="code-description" {...riseIn(0.7)}>
                    Where my illustration brain meets the keyboard
                </motion.p>
            </div>

            <div style={{margin:"0 10%"}}>
                    {/* <hr /> */}
                <motion.div className="Works" {...slideIn(-40, 1.1)} whileHover={{ x: 10 }}>
                    {/* <hr /> */}
                    <div style={{display:"flex", gap:"20px"}}>

                    <p>01</p>
                    <h3>Rider Hive</h3>
                    </div>
                    
                   
                        <ul>
                            <li>Reactjs</li>
                            <li>Tailwind</li>
                            <li> 
                                Vercel
                            </li>
                        </ul>
                    
                    <a href="https://rider-hive.vercel.app">
                    
                    <div style={{display:"flex", gap:"10px"}}>

                    <p>Live</p>
                    <p><BsArrowUpRightCircle/></p>
                    </div>
                    </a>

                </motion.div>
                    <motion.hr {...drawLine(1.25)} />
                <motion.div className="Works" {...slideIn(-40, 1.28)} whileHover={{ x: 10 }}>
                    {/* <hr /> */}
                    <div style={{display:"flex", gap:"20px"}}>

                    <p>02</p>
                    <h3>Devrift</h3>
                    </div>
                  
                        <ul>
                            <li>Reactjs</li>
                            <li>Bootstrap</li>
                            <li> 
                                Vercel
                               </li>
                        </ul>
                        
                    <a href="https://devrift-interprise.vercel.app">
                    
                        <div style={{display:"flex", gap:"10px"}}>

                        <p>Live</p>
                        <p><BsArrowUpRightCircle/></p>
                        </div>
                    </a>

                    


                </motion.div>
                    <motion.hr {...drawLine(1.43)} />
                <motion.div className="Works" {...slideIn(-40, 1.46)} whileHover={{ x: 10 }}>
                    {/* <hr /> */}
                    <div style={{display:"flex", gap:"20px"}}>

                    <p>03</p>
                    <h3>Loamy</h3>

                    </div>
                    
                         <ul>
                            <li>Reactjs</li>
                            <li>CSS3</li>
                            <li>
                               
                                Vercel
                               
                                
                            </li>
                        </ul>
                   

                     <a href="https://loamy-ebon.vercel.app">
                    
                        <div style={{display:"flex", gap:"10px",}}>

                        <p>Live</p>
                        <p><BsArrowUpRightCircle/></p>
                        </div>
                    </a>


                    

                </motion.div>
                    <motion.hr {...drawLine(1.61)} />
                <motion.div className="Works" {...slideIn(-40, 1.64)} whileHover={{ x: 10 }}>
                    {/* <hr /> */}
                    <div style={{display:"flex", gap:"20px"}}>

                    <p>04</p>
                    <h3>Gregamma</h3>
                    </div>
                    
                        <ul>
                            <li>HTMl5</li>
                            <li>CSS3</li>
                            <li> 
                                Vercel
                               </li>
                        </ul>
                      


                     <a href="
                            https://gregamma.vercel.app">
                    
                        <div style={{display:"flex", gap:"10px", justifyContent:"end"}}>

                        <p>Live</p>
                        <p><BsArrowUpRightCircle/></p>
                        </div>
                    </a>


                    

                </motion.div>
                <motion.hr {...drawLine(1.61)} />
                <motion.div className="Works" {...slideIn(-40, 1.64)} whileHover={{ x: 10 }}>
                    {/* <hr /> */}
                    <div style={{display:"flex", gap:"20px"}}>

                    <p>05</p>
                    <h3>Main Portfolio</h3>
                    </div>
                    
                        <ul>
                            <li>Reactjs</li>
                            <li>CSS3</li>
                            <li> 
                                Vercel
                               </li>
                        </ul>
                      


                     <a href="
                           https://chris-codes-portfolio.vercel.app">
                    
                        <div style={{display:"flex", gap:"10px", justifyContent:"end"}}>

                        <p>Live</p>
                        <p><BsArrowUpRightCircle/></p>
                        </div>
                    </a>


                    

                </motion.div>


            </div>

            <div className="Stacks">
                <motion.p {...riseIn(1.8)}>Reacjs</motion.p>
                <motion.p {...riseIn(1.9)}>HTML5</motion.p>
                <motion.p {...riseIn(2.0)}>CSS3</motion.p>
                <motion.p {...riseIn(2.1)}>Tailwind</motion.p>
                <motion.p {...riseIn(2.2)}>Bootstrap</motion.p>
                <motion.p {...riseIn(2.3)}>Clip studio Paint</motion.p>
                <motion.p {...riseIn(2.4)}>Ibis Paint X</motion.p>
            </div>
        </section>

        <motion.section
            className="about-card"
            id="babanla"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{
                opacity: { duration: 1.2, ease },
                y: { duration: 1.2, ease },
            }}
        >
            
<div className="about-right">

    <motion.span className="about-kicker" {...fadeIn()}>
        FIRST THINGS FIRST
    </motion.span>

    <h3>
        <SplitText text="I'm Mathias." delay={0.2} />
        <br />
        <span><SplitText text="Nice to meet you." mode="chaos" delay={0.6} /></span>
    </h3>

    <motion.p className="about-lead" {...riseIn(0.7)}>
        I have a thing for making things  sometimes
        it's an interface, sometimes it's an illustration,
        and sometimes it's both.
    </motion.p>

    <div className="about-story">
        <motion.p {...riseIn(1.0)}>
            I'm a developer and digital illustrator from
            Nigeria. I've always been the person curious
            about how things work, why they look the way
            they do, and whether I could make something
            better.
        </motion.p>

        <motion.p {...riseIn(1.15)}>
            These days, you'll find me somewhere between
            a code editor and a drawing canvas. I enjoy
            the precision of development just as much as
            the freedom of making art.
        </motion.p>

        <motion.p {...riseIn(1.3)}>
            I'm not particularly interested in making
            things just to fill space. I like a little
            thought behind the details.
        </motion.p>
    </div>

    <motion.div className="about-signoff" {...fadeIn(1.8)}>
        <span>ANYWAY, THAT'S THE SHORT VERSION.</span>
        <motion.span className="signature" {...slideIn(30, 2.0)}>— Mathias.</motion.span>
    </motion.div>

</div>

        </motion.section>

        <section className="Tracks" id="Tracks">
            <div className="Tracks-heading">
                <motion.p {...slideIn(-40)}>SERVICES</motion.p>
                <h3><SplitText text="Two crafts," delay={0.2} />{" "}
                    <span><SplitText text="one queue." mode="chaos" delay={0.6} /></span>
                </h3>
            </div>

            <motion.div
                className="Tracks-grid"
                initial="hidden"
                whileInView="show"
                viewport={view}
                variants={staggerChildren(0.2, 0.4)}
            >
                {serviceTracks.map((track, cardIndex) => {
                    const cardDelay = cardIndex * 0.2
                    return (
                    <motion.article
                        className={`Tracks-card Tracks-card--${track.theme}`}
                        data-number={track.number}
                        key={track.number}
                        variants={trackCard}
                        whileHover={{ y: -6 }}
                    >
                        <div className="Tracks-card-content">
                            <motion.div className="Tracks-meta" {...fadeIn(0.3 + cardDelay)}>
                                <span className="Tracks-pill">{track.label}</span>
                                <span className="Tracks-count">{track.number} / 02</span>
                            </motion.div>

                            <h3 className="Tracks-title">
                                <WordReveal text={track.title} delay={0.5 + cardDelay} />
                                <motion.span {...fadeIn(0.5 + cardDelay)}>.</motion.span>
                            </h3>
                            <motion.p className="Tracks-blurb" {...fadeIn(0.7 + cardDelay)}>{track.blurb}</motion.p>

                            <motion.ul
                                className="Tracks-rows"
                                initial="hidden"
                                whileInView="show"
                                viewport={view}
                                variants={staggerChildren(0.1, 0.9 + cardDelay)}
                            >
                                {track.rows.map((row, index) => (
                                    <motion.li
                                        className="Tracks-row"
                                        key={row.title}
                                        variants={trackRow}
                                        whileHover={{ x: 8 }}
                                    >
                                        <span className="Tracks-row-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="Tracks-row-copy">
                                            <strong>{row.title}</strong>
                                            <small>{row.description}</small>
                                        </span>
                                        <FiArrowUpRight className="Tracks-arrow" aria-hidden="true" />
                                    </motion.li>
                                ))}
                            </motion.ul>

                            <div className="Tracks-footer">
                                {/* <p><span>From</span> <strong>{track.price}</strong></p> */}
                                <motion.a className="Tracks-button" href="#contact" {...fadeIn(1.7 + cardDelay)}>
                                    {track.action}
                                    <FiArrowUpRight aria-hidden="true" />
                                </motion.a>
                            </div>
                        </div>
                    </motion.article>
                    )
                })}
            </motion.div>
        </section>

        <footer id="contact">
            <div>
                <motion.p className="footer-label" {...slideIn(-40)}> CONTACT</motion.p>
                <h3 className="footer-heading"><SplitText text="Have something" delay={0.2} />{" "}<span style={{
                    color:'#ff4b2b'
                }}><SplitText text="in mind?" mode="chaos" delay={0.6} /></span></h3>
            </div>

            <div className="contact-links">
             <motion.div {...slideIn(60, 1.0)} whileHover={{ x: -8 }}>
                <a className="contact-link" href="mailto:mathiasonyebuchi13@gmail.com">

                <p style={{opacity:"0.6"}}>EMAIL</p> <p>
                    <MdMail/>
                </p>
                </a>
            </motion.div>
            <motion.hr {...drawLine(1.12, 1)} />

             <motion.div {...slideIn(60, 1.15)} whileHover={{ x: -8 }}>
                <a className="contact-link" href="https://www.instagram.com/choatic_calmness?knvt=MWRkaXp2dGhvNG0xZg%3D%3D&utm_source=qr">
                
                <p style={{opacity:"0.6"}}>INSTAGRAM</p> <p>
                    <BsInstagram/>
                </p>
                </a>
            </motion.div>
                 <motion.hr {...drawLine(1.27, 1)} />
             <motion.div {...slideIn(60, 1.3)} whileHover={{ x: -8 }}>
                <a className="contact-link" href="www.tiktok.com/@chaotic_calmess">
                
                <p style={{opacity:"0.6"}}>TIKTOK</p> <p>
                    <BsTiktok/>
                </p>
                </a>
            </motion.div>
            <motion.hr {...drawLine(1.42, 1)} />

             <motion.div {...slideIn(60, 1.45)} whileHover={{ x: -8 }}>
                <a className="contact-link" href="https://github.com/atrojiggambob22?tab=repositories">
                
                <p style={{opacity:"0.6"}}>GITHUB</p> <p>
                    <DiGithub/>
                </p>
                </a>
            </motion.div>
            </div>

           
           <motion.div
                className="project-row"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={view}
                transition={{
                    opacity: { duration: 0.9, ease, delay: 1.7 },
                    y: { duration: 1.1, ease, delay: 1.7 },
                }}
            >
            <h3 className="project-title"><WordReveal text="Start a project" delay={1.7} /></h3>
            <motion.p className="project-arrow" whileHover={{ x: 8 }}>
                <BsArrowRightCircle /> 
                </motion.p>
           </motion.div>


           <motion.div
                className="footer-bottom"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={view}
                transition={{ duration: 0.9, ease, delay: 2.2 }}
            >
            <h3><WordReveal text="2026 CALM CHAOS" delay={2.2} /></h3>
           <h3><WordReveal text="RIVERS NIGERIA" delay={2.2} /></h3>
           </motion.div>
        </footer>
        </>
    )
}

