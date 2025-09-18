import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'

const JobsPage = () => {

    const jobData = useLoaderData();

  return (
    <div className='jobs'>
        {jobData.map((job)=>{
            return <Link to={job.id.toString()} key={job.id}>
                <h4>Title: {job.title}</h4>
                <h4>Location: {job.location}</h4>
                <h4>Company: {job.linkedinCompanyName}</h4>
            </Link>
        })}
    </div>
  )
}

export default JobsPage

export const jobsLoader = async () => {
    const res = await fetch("http://localhost:5000/jobs")
    if(!res.ok) throw Error("Jobs not found")
    return res.json();
}