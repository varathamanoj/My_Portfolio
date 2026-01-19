import React from 'react'
import ProjectCard from './ProjectCard';

/**
 * Components
 */
const works = [
  {
    imgSrc: '/images/Project1.png',
    title: 'AI-powered Holiday Trip Planner',
    tags: ['Next.js ', 'Convex','OpenAI API'],
    projectLink: 'https://go-holidayz-ai-app1-jlip.vercel.app/'
  },
  {
    imgSrc: '/images/Project2.png',
    title: 'E-commerce website',
    tags: ['HTML', 'CSS','React'],
    projectLink: 'https://ecomwebappmanoj.netlify.app/'
  },

];

const Work = () => {
  return (
    <section id='work' className='section'>

        <div className="container">
            <h2 className="headline-2 mb-8 reveal-up">
                My Project Highlights
            </h2>

            <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
                {works.map(({imgSrc, title, tags, projectLink}, key)=>(
                    <ProjectCard key={key} imgSrc={imgSrc} title={title} tags={tags} projectLink={projectLink} classes="reveal-up"/>
                ))}
            </div>
        </div>

    </section>
  )
}

export default Work