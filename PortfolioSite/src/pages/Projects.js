import "../styles/Projects.css"
import { Link } from "react-router-dom"

export default function MyGames() {

    return (
        <div id="project-container">
            
            <h1>Projects</h1>

            <div className="project-flex-container" >
                {/* GameWith (source is private, so there is no Source button) */}
                <div className="project">
                    <div className="proj-img-container">
                        <img className="project-image" src="/images/projectthumbnails/gamewiththumb.png" alt="Two characters facing off in a GameWith 3D arena game"/>
                        <div className="proj-container-overlay">
                            <h2 className="project-title">GameWith</h2>
                        </div>
                    </div>
                    <a href="https://gamewith.io" target="_blank" rel="noopener noreferrer">
                        <button className= "project-button-try" style={{ width: '100%' }}>Try</button>
                    </a>
                </div>

                {/* Current Site */}
                <div className="project">
                    <div className="proj-img-container"> 
                        <img className="project-image" src="/images/projectthumbnails/portfolioprojectthumbnail.png" alt="Portfolio site thumbnail"/>
                        <div className="proj-container-overlay"> 
                            <h2 className="project-title">This Site!</h2>
                        </div>
                    </div>
                    <button className= "project-button-try"><Link className="nav-link" to="..">Try</Link></button>
                    <a href="https://github.com/apeffer" target="_blank" rel="noopener noreferrer">
                        <button className= "project-button-source">
                            <img src="/images/icons/github-mark-white.png" alt="github icon" />
                            Source
                        </button>
                    </a>
                </div>

                {/* Pokemon App */}
                <div className="project">
                    <div className="proj-img-container">
                        <img className="project-image" src="/images/projectthumbnails/PokemonThumbnail.png" alt="Pokemon App Icon"/>
                        <div className="proj-container-overlay">
                            <h2 className="project-title">Pokemon App</h2>
                        </div>
                    </div>
                    <button className= "project-button-try"><Link className="nav-link"  to="../pokemonapp">Try</Link></button>
                    <a href="https://github.com/APeffer/Pokemon-App" target="_blank" rel="noopener noreferrer">
                        <button className= "project-button-source">
                            <img src="/images/icons/github-mark-white.png" alt="github icon" />
                            Source
                        </button>
                    </a>
                </div>

                {/* MyEZRecipe App */}
                <div className="project">
                    <div className="proj-img-container">
                        <img className="project-image" src="/images/projectthumbnails/myezrecipethumb.png" alt="Recipe app thumbnail"/>
                        <div className="proj-container-overlay">
                            <h2 className="project-title">C.R.U.D Recipe App</h2>
                        </div>
                    </div>
                    <button className= "project-button-try"><a href="https://my-ez-recipe.vercel.app" className="nav-link" target="_blank" rel="noopener noreferrer">Try</a></button>
                    <a href="https://github.com/APeffer/MyEZRecipe" target="_blank" rel="noopener noreferrer">
                        <button className= "project-button-source">
                            <img src="/images/icons/github-mark-white.png" alt="github icon" />
                            Source
                        </button>
                    </a>
                </div>
            </div>          
        </div>
    )
}