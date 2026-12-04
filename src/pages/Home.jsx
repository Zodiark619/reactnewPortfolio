import React from 'react'

const Home = () => {
    return (

        <>
            <div className="card" style={{width: '18rem'}}>
                <img src={'foto.jpg'} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <p className="card-text">Software Developer with 1 year of work experience in web development.</p>
                        <p>Experienced in developing implementations using C#, ASP.NET Core, and Entity Framework Core (EF  Core).</p>
                        <p>Familiar with RESTful API, database management with PostgreSQL and SQLite, authentication and authorization with JWT, and also API integration in frontend using React.</p>
                <p><a target="_blank" href="https://taskmateportfolio.vercel.app">Taskmate portfolio</a></p>
                <p><a target="_blank" href="https://github.com/Zodiark619/reactbeginner/tree/main">Github</a></p>
                    <p className="d-flex flex-wrap gap-2">
                        <span className="badge text-bg-secondary">React</span>
                        <span className="badge text-bg-secondary">.NET Core</span>
                        <span className="badge text-bg-secondary">C#</span>
                        <span className="badge text-bg-secondary">PostgreSQL</span>
                        <span className="badge text-bg-secondary">SQLite</span>
                    </p>
                </div>
            </div>
        </>
    )
}
export default Home
