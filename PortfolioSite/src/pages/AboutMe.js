import React from 'react';
import '../styles/AboutMe.css';

export default function AboutMe() {
    const languageSkills = ['JavaScript', 'TypeScript', 'Python', 'C#', 'Dart']
    const frontendSkills = ['React.js', 'HTML', 'CSS', 'SASS', 'Bootstrap', 'TailwindCSS', 'Next.js', 'three.js', 'Flutter' ]
    const backendSkills = ['Node.js', 'Express.js', 'JWT (JSON Web Tokens)', 'BCrypt' ]
    const dataSkills = ['SQL', 'MySQL', 'Microsoft SQL Server', 'MongoDB']

  return (
    <div className='aboutme-container'>


        <div className="text-center">
            <div className="p-5 p-md-5 text-center" id='aboutme-header'>
                <h1>About Me</h1>
                <p>
                    After serving for six years in the U.S. Air Force as an electrician, finishing as an Electrical Systems Supervisor, I decided I wanted to pursue my education in a field I was passionate about. 
                    I graduated Magna Cum Laude from Texas State University in May 2025 with a B.S. in Computer Science and a minor in Mass Communication. 
                    I'm now a Software Engineer at Visa on the Platform Products team, where I build Flutter mobile app features. 
                    I enjoy the challenges of learning new tools and solving problems with computers and software. 
                </p>             
                
            </div>
            

            <div className="" id='aboutme-body'>

            <h1 className='' id='skills-header'>Skills:</h1>
                <div className='p-3 skill-container'>
                    <ul>
                        <h3>Languages</h3>
                        {languageSkills.map((skill, index) => (
                            <li key={index} className='skill'>{skill}</li> 
                        ))}
                    </ul>
                    <ul>
                        <h3>Front End</h3>
                        {frontendSkills.map((skill, index) => (
                            <li key={index} className='skill'>{skill}</li> 
                        ))}
                    </ul>
                    <ul>
                        <h3>Back End</h3>
                        {backendSkills.map((skill, index) => (
                            <li key={index} className='skill'>{skill}</li> 
                        ))}
                    </ul>
                    <ul>
                        <h3>Databases</h3>
                        {dataSkills.map((skill, index) => (
                            <li key={index} className='skill'>{skill}</li> 
                        ))}
                    </ul>
                    
                </div>
            </div>    
        </div>


    </div>
  )
}
