import React from 'react'
// import { useParams } from 'react-router-dom'
import JobDetail from './JobDetail';
import { useLoaderData } from 'react-router-dom';

const JobDetails = () => {

    const JobDetail = useLoaderData();

    // const {id} = useParams();


  return (
    <div className='job-details'>
      {/* <h1>ID is: { id }</h1> */}
      <p><b>Job Details:</b> {JobDetail.title}</p>
      <p><b>Company Name:</b> {JobDetail.companyName}</p>
      <p><b>Location:</b> {JobDetail.location}</p>
      <p><b>Description:</b>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur, tempora architecto quaerat vitae, culpa suscipit consequuntur aperiam voluptates ipsa rerum officia illo commodi. Explicabo sint culpa pariatur! Officiis rem alias beatae quis itaque ea libero, natus consectetur! Porro praesentium accusantium nemo reiciendis omnis. Rerum repudiandae aut magni laudantium. Ad, maxime!</p>

      <button>Apply</button>

    </div>
  )
}

export default JobDetails

//Using Loader Function


export const JobDetailLoader = async ({params}) => {
    const {id} = params;

    const res = await fetch("http://localhost:5000/jobs/" + id)
    if(!res.ok) throw Error("Job not found")
    return res.json();
}

