import React from "react";

function ResumePreview({resumeData}){

return(

<div style={{border:"1px solid gray",padding:"20px",width:"450px"}}>

<h1>{resumeData.name}</h1>

<h3>Professional Summary</h3>
<p>{resumeData.summary}</p>

<h3>Education</h3>
<p>{resumeData.education}</p>

<h3>Skills</h3>
<p>{resumeData.skills}</p>

<h3>Experience</h3>
<p>{resumeData.experience}</p>

</div>

)

}

export default ResumePreview