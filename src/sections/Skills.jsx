import { motion } from "framer-motion";
import "../styles/skills.css";
function Skills() {

  const skills = [

    {name:"HTML",level:95},

    {name:"CSS",level:90},

    {name:"JavaScript",level:85},

    {name:"React",level:80},

    {name:"Git & GitHub",level:75},

    {name:"Python",level:70},

  ];

  return(

<section id="skills" className="skills">

<h2 className="section-title">

My Skills

</h2>

<div className="skills-grid">

{

skills.map((skill,index)=>(

<motion.div
  className="skill-card"
  key={index}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.2 }}
  viewport={{ once: true }}
>

  <div className="skill-header">
    <h3>{skill.name}</h3>
    <span>{skill.level}%</span>
  </div>

  <div className="progress">
    <div
      className="progress-bar"
      style={{ width: `${skill.level}%` }}
    ></div>

</div>
</motion.div>

))

}

</div>

</section>

  )

}

export default Skills;