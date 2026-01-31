import styles from './ProjectsStyles.module.css';
import ProjectCard from '../../common/ProjectCard';
import logo from '../../assets/logo5.png'
import url from '../../assets/url3.jpg'
import Mail from '../../assets/mail_assist.jpg'
function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={logo}
          link="https://github.com/sanjogwadhwa/LeetCode-buddy-"
          h3="LeetCodeBuddy"
          p="Coding Assistant"
        />
        <ProjectCard
          src={url}
          link="https://github.com/sanjogwadhwa/TriMy"
          h3="TriMy"
          p="A URL Shortener"
        />
        <ProjectCard
          src={Mail}
           link="https://github.com/sanjogwadhwa/BudgetWise"
          h3="BudgetWise"
          p="Income & Expense Tracker"
        />
        
      </div>
    </section>
  );
}

export default Projects;
