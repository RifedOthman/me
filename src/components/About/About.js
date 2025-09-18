import React from 'react';
import Typed from 'react-typed';

import './About.scss';
import wharfMe from 'assets/images/3.gif'


class About extends React.Component {

  state = {
    isPageOne: true,
    isPageTwo: false,
    isPageThree: false,
    pageTwoIsVisible: false,
    pageThreeIsVisible: false
  }

  goToPageOne = () => {
      this.setState({
        isPageOne: true,
        isPageTwo: false,
        isPageThree: false
      });
  }

  goToPageTwo = () => {
      this.setState({
        isPageOne: false,
        isPageTwo: true,
        isPageThree: false
      });
  }

  goToPageThree = () => {
      this.setState({
        isPageOne: false,
        isPageTwo: false,
        isPageThree: true
      });
  }

  openPageTwo = () => {
      this.setState({
        isPageOne: false,
        isPageTwo: true,
        isPageThree: false,
        pageTwoIsVisible: true
      });
  }

  openPageThree = () => {
      this.setState({
        isPageOne: false,
        isPageTwo: false,
        isPageThree: true,
        pageThreeIsVisible: true
      });
  }

  render() {
    const {
      isPageOne = this.state.isPageOne ? 'active' : 'inactive',
      isPageTwo = this.state.isPageTwo ? 'active' : 'inactive',
      isPageThree = this.state.isPageThree ? 'active' : 'inactive',
      pageTwoIsVisible = this.state.pageTwoIsVisible ? 'visible' : 'invisible',
      pageThreeIsVisible = this.state.pageThreeIsVisible ? 'visible' : 'invisible'
    } = this.props;

    return (
      <div className="about-container">
        {/*
        <div className="about-header">about me</div>
        */}
        <div className="window-container">
          <div className="window-head">
            <div className="window-control-container">
              <div className="window-control close" />
              <div className="window-control minimize" />
              <div className="window-control expand" />
            </div>
            <div className="window-tab-container">
              <button className={ `window-tab ${ isPageOne }` }
                      onClick={ this.goToPageOne }>
                me
              </button>
              <button className={ `window-tab ${ isPageTwo } ${ pageTwoIsVisible }` }
                      onClick={ this.goToPageTwo }>
                me22
              </button>
              <button className={ `window-tab ${ isPageThree } ${ pageThreeIsVisible }` }
                      onClick={ this.goToPageThree }>
                projects
              </button>
            </div>
          </div>
          <div className="window-bar">
            <div className={ `window-address ${ isPageOne }` }>Rifed.me/HEY</div>
            <div className={ `window-address ${ isPageTwo }` }>Rifed.me/me</div>
            <div className={ `window-address ${ isPageThree }` }>Rifed.me/projects</div>
          </div>
          <div className={ `window-page-one ${ isPageOne }` }>
            <Typed className="window-page-one-header"
              strings={[
                'print(<span class="primary">"hello world!"</span>)',
                'System.<span class="primary">out</span>.println(<span class="primary">"hello world!"</span>)&semi;',
                'printf(<span class="primary">"hello world!"</span>)&semi;',
                'cout &lt;&lt; <span class="primary">"hello world!"</span>&semi;'
              ]}
              typeSpeed={65}
              backSpeed={40}
              loop
            />
            <div className="window-page-one-text">
            Je suis étudiant à ESTIAM et je vis actuellement à Paris, en France, avec une véritable passion pour le développement logiciel ! Curieux et déterminé, je cherche constamment à apprendre et à approfondir ma compréhension des technologies, qu’elles soient nouvelles ou déjà établies. Mon objectif est de mettre à profit mes compétences et mes connaissances pour concevoir des solutions innovantes et utiles, capables d’avoir un impact concret et positif sur les utilisateurs finaux.

En dehors de mes projets et de mes études, j’aime aussi profiter de mon temps libre pour jouer au billard .☺
            </div>
            <button className="window-page-one-link" onClick={ this.openPageThree }>
              MY PROJECTS 
            </button>
          </div>
          <div className={ `window-page-two ${ isPageTwo }` }>
            <div className="window-page-two-image-container">
              <img className="window-page-two-image" src={ wharfMe }></img>
              <div className="window-page-two-image-text">
                <span className="primary" style={{ fontWeight: 600 }}>this is: </span>
                 👋
              </div>
            </div>
            <div className="window-page-two-image-container">
              <div className="window-page-two-image-text">
                <span className="primary" style={{ fontWeight: 600 }}>this is: </span>
                my love for sunsets ✨
              </div>
            </div>
            <div className="window-page-two-image-container">
              <img className="window-page-two-image" ></img>
              <div className="window-page-two-image-text">
                <span className="primary" style={{ fontWeight: 600 }}>this is: </span>
                me again 🌻
              </div>
            </div>
          </div>
          <div className={ `window-page-three ${ isPageThree }` }>
            <div className="window-page-three-header">
              My Projects
            </div>
            <div className="window-page-three-content">
              <div className="project-card">
                <h3 className="project-title">EstiamFront</h3>
                <p className="project-description">
                  Angular academic project with authentication, CRUD operations, and API integration. 
                  Features include lazy loading, error handling, and responsive design.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">Angular</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">SCSS</span>
                  <span className="tech-tag">Node.js</span>
                </div>
                <a 
                  href="https://github.com/RifedOthman/EstiamFront" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub 🚀
                </a>
              </div>
              <div className="project-card">
                <h3 className="project-title">EstiamSpace</h3>
                <p className="project-description">
                  Native cross-platform mobile app built with React Native. Features image/video sharing, 
                  authentication with Supabase, comments, likes, and real-time notifications.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">React Native</span>
                  <span className="tech-tag">JavaScript</span>
                  <span className="tech-tag">Supabase</span>
                  <span className="tech-tag">Expo</span>
                </div>
                <a 
                  href="https://github.com/RifedOthman/EstiamSpace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub 🚀
                </a>
              </div>
              <div className="project-card">
                <h3 className="project-title">Whatsupp</h3>
                <p className="project-description">
                  WhatsApp clone application with modern UI/UX. Built with Java and Spring framework, 
                  featuring real-time messaging, Docker containerization, and responsive design.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">Java</span>
                  <span className="tech-tag">Spring</span>
                  <span className="tech-tag">HTML</span>
                  <span className="tech-tag">Docker</span>
                </div>
                <a 
                  href="https://github.com/RifedOthman/Whatsupp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub 🚀
                </a>
              </div>
              <div className="project-card">
                <h3 className="project-title">Resume Matching System</h3>
                <p className="project-description">
                  Modern Resume/CV matching system with AI integration. Features PDF parsing, 
                  job description matching, responsive design, and light/dark themes.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">Tailwind CSS</span>
                  <span className="tech-tag">OpenAI API</span>
                </div>
                <a 
                  href="https://github.com/RifedOthman/Resume-Matching-System" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub 🚀
                </a>
              </div>
              <div className="project-card">
                <h3 className="project-title">Personal Website</h3>
                <p className="project-description">
                  Modern React portfolio website with parallax scrolling, theme system, 
                  and responsive design. Built with React, SCSS, and modern web technologies.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">SCSS</span>
                  <span className="tech-tag">JavaScript</span>
                  <span className="tech-tag">Parallax</span>
                </div>
                <a 
                  href="https://github.com/RifedOthman" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub 🚀
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default About;