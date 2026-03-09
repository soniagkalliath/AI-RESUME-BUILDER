import React, { useEffect, useState } from "react";
import AIHelper from "./AIHelper";
import roleJSON from "../assets/jobRole.json";

function ResumeForm({resumeData,setResumeData}){

    

function handleChange(e){

setResumeData({
...resumeData,
[e.target.name]:e.target.value
})

}
console.log(resumeData);

return(

<div style={{width:"400px"}}>

<h2>AI Resume Builder</h2>

<input
name="name"
placeholder="Name"
onChange={handleChange}
/>

<br/><br/>

<textarea
name="education"
placeholder="Education"
onChange={handleChange}
/>

<br/><br/>

<textarea
name="experience"
placeholder="Experience"
onChange={handleChange}
/>

<br/><br/>

<select name="jobRole" onChange={handleChange}>
    <option defaultValue={'Choose Job Role'} hidden disabled>Choose Job Role</option>
    {
        roleJSON.jobRoles?.map(role=>(
            <option key={role} value={role}>{role}</option>
        ))
    }
</select>
<br/><br/>
{/* <textarea
name="skills"
placeholder="Skills"
value={resumeData.skills}
onChange={handleChange}
/>

<br/><br/> */}

{/* <textarea
name="summary"
placeholder="Professional Summary"
value={resumeData.summary}
onChange={handleChange}
/> */}

<br/><br/>

<AIHelper
resumeData={resumeData}
setResumeData={setResumeData}
/>

</div>

)

}

export default ResumeForm